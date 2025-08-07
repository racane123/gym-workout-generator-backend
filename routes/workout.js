import express from 'express';
import pool from '../db/db.js';
import { authenticateToken } from './auth.js';

const router = express.Router();

// Generate workout routine based on user data (protected)
router.post('/generate', authenticateToken, async (req, res) => {
  try {
    const {
      user_id,
      fitness_level,
      primary_goal,
      workout_frequency,
      equipment,
      focus_areas,
      health_considerations
    } = req.body;

    // Ensure the user is only generating for themselves
    if (req.user.userId !== user_id) {
      return res.status(403).json({ error: 'Forbidden: Cannot generate workout for another user' });
    }

    // Validate required fields
    if (!user_id || !fitness_level || !primary_goal || !workout_frequency) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Build the workout routine
    const routine = await generateWorkoutRoutine({
      fitness_level,
      primary_goal,
      workout_frequency,
      equipment,
      focus_areas,
      health_considerations
    });

    // Save the routine to database (stringify routine for JSONB column)
    const routineQuery = `
      INSERT INTO workout_routines (user_id, routine_data)
      VALUES ($1, $2)
      RETURNING id, created_at
    `;

    const routineResult = await pool.query(routineQuery, [user_id, JSON.stringify(routine)]);
    const savedRoutine = routineResult.rows[0];

    if (!savedRoutine) {
      return res.status(500).json({ error: 'Failed to save workout routine' });
    }

    res.json({
      message: 'Workout routine generated successfully',
      routine_id: savedRoutine.id,
      routine: routine,
      created_at: savedRoutine.created_at
    });

  } catch (error) {
    console.error('Error generating workout:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user's workout routine (protected)
router.get('/user/:userId', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    if (parseInt(userId) !== req.user.userId) {
      return res.status(403).json({ error: 'Forbidden: Cannot access another user\'s routine' });
    }

    const query = `
      SELECT id, routine_data, created_at, updated_at
      FROM workout_routines
      WHERE user_id = $1
      ORDER BY created_at DESC
      LIMIT 1
    `;

    const result = await pool.query(query, [userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'No workout routine found for this user' });
    }

    res.json(result.rows[0]);

  } catch (error) {
    console.error('Error fetching workout routine:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all exercises (public, no auth required)
router.get('/exercises', async (req, res) => {
  try {
    const { muscle_group, difficulty, equipment } = req.query;
    
    let query = 'SELECT * FROM exercises WHERE 1=1';
    const params = [];
    let paramCount = 0;

    if (muscle_group) {
      paramCount++;
      query += ` AND target_muscle_group = $${paramCount}`;
      params.push(muscle_group);
    }

    if (difficulty) {
      paramCount++;
      query += ` AND difficulty_level = $${paramCount}`;
      params.push(difficulty);
    }

    if (equipment) {
      paramCount++;
      query += ` AND $${paramCount} = ANY(equipment_required)`;
      params.push(equipment);
    }

    query += ' ORDER BY name';

    const result = await pool.query(query, params);
    res.json(result.rows);

  } catch (error) {
    console.error('Error fetching exercises:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Log workout session (protected)
router.post('/log', authenticateToken, async (req, res) => {
  try {
    const { user_id, routine_id, workout_date, log_data } = req.body;
    if (req.user.userId !== user_id) {
      return res.status(403).json({ error: 'Forbidden: Cannot log workout for another user' });
    }

    if (!user_id || !routine_id || !workout_date || !log_data) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const query = `
      INSERT INTO workout_logs (user_id, routine_id, workout_date, log_data)
      VALUES ($1, $2, $3, $4)
      RETURNING id, created_at
    `;

    const result = await pool.query(query, [user_id, routine_id, workout_date, log_data]);

    res.status(201).json({
      message: 'Workout logged successfully',
      log_id: result.rows[0].id,
      created_at: result.rows[0].created_at
    });

  } catch (error) {
    console.error('Error logging workout:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get workout history (protected)
router.get('/history/:userId', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 10 } = req.query;
    if (parseInt(userId) !== req.user.userId) {
      return res.status(403).json({ error: 'Forbidden: Cannot access another user\'s history' });
    }

    const query = `
      SELECT wl.id, wl.workout_date, wl.log_data, wl.created_at,
             wr.routine_data
      FROM workout_logs wl
      JOIN workout_routines wr ON wl.routine_id = wr.id
      WHERE wl.user_id = $1
      ORDER BY wl.workout_date DESC
      LIMIT $2
    `;

    const result = await pool.query(query, [userId, limit]);
    res.json(result.rows);

  } catch (error) {
    console.error('Error fetching workout history:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Helper function to generate workout routine
async function generateWorkoutRoutine(userData) {
  const {
    fitness_level,
    primary_goal,
    workout_frequency,
    equipment,
    focus_areas,
    health_considerations
  } = userData;

  // Get exercises based on user criteria
  let exerciseQuery = `
    SELECT * FROM exercises
    WHERE difficulty_level <= $1
    AND ($2 = ANY(equipment_required) OR 'Bodyweight' = ANY(equipment_required))
  `;

  const queryParams = [fitness_level];
  
  // Add equipment filter
  if (equipment && equipment.length > 0) {
    queryParams.push(equipment);
  } else {
    queryParams.push(['Bodyweight']); // Default to bodyweight if no equipment specified
  }

  // Add health considerations filter
  if (health_considerations && health_considerations.length > 0) {
    const healthFilters = health_considerations.filter(h => h !== 'None');
    if (healthFilters.length > 0) {
      exerciseQuery += ` AND NOT (description ILIKE ANY($${queryParams.length + 1}))`;
      queryParams.push(healthFilters.map(h => `%${h}%`));
    }
  }

  exerciseQuery += ' ORDER BY target_muscle_group, name';

  const exerciseResult = await pool.query(exerciseQuery, queryParams);
  const allExercises = exerciseResult.rows;

  // Group exercises by muscle group
  const exercisesByMuscleGroup = {};
  allExercises.forEach(exercise => {
    if (!exercisesByMuscleGroup[exercise.target_muscle_group]) {
      exercisesByMuscleGroup[exercise.target_muscle_group] = [];
    }
    exercisesByMuscleGroup[exercise.target_muscle_group].push(exercise);
  });

  // Generate workout split based on frequency
  const workoutSplit = generateWorkoutSplit(workout_frequency, focusAreas);
  
  // Build the routine
  const routine = {
    user_data: userData,
    workout_split: workoutSplit,
    exercises: exercisesByMuscleGroup,
    generated_at: new Date().toISOString()
  };

  return routine;
}

// Helper function to generate workout split
function generateWorkoutSplit(frequency, focusAreas) {
  const splits = {
    1: ['Full Body'],
    2: ['Upper Body', 'Lower Body'],
    3: ['Push', 'Pull', 'Legs'],
    4: ['Push', 'Pull', 'Legs', 'Full Body'],
    5: ['Push', 'Pull', 'Legs', 'Upper Body', 'Lower Body'],
    6: ['Push', 'Pull', 'Legs', 'Upper Body', 'Lower Body', 'Full Body'],
    7: ['Push', 'Pull', 'Legs', 'Upper Body', 'Lower Body', 'Core', 'Cardio']
  };

  return splits[frequency] || splits[3]; // Default to 3-day split
}

export default router; 