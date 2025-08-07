import express from 'express';
import pool from '../db/db.js';

const router = express.Router();

// Get survey questions/options
router.get('/questions', (req, res) => {
  const surveyOptions = {
    fitnessLevels: ['Beginner', 'Intermediate', 'Advanced'],
    primaryGoals: ['Muscle Gain', 'Fat Loss', 'Strength', 'Endurance'],
    workoutFrequencies: [1, 2, 3, 4, 5, 6, 7],
    equipmentOptions: [
      'Bodyweight',
      'Dumbbells',
      'Barbell',
      'Pull-up Bar',
      'Bench',
      'Machine',
      'Full Gym'
    ],
    focusAreas: [
      'Upper Body',
      'Lower Body',
      'Core',
      'Chest',
      'Back',
      'Shoulders',
      'Arms',
      'Legs',
      'Full Body'
    ],
    healthConsiderations: [
      'Knee pain',
      'Shoulder issues',
      'Back problems',
      'Wrist pain',
      'Ankle issues',
      'None'
    ]
  };

  res.json(surveyOptions);
});

// Submit survey and create user
router.post('/submit', async (req, res) => {
  try {
    const {
      email,
      password_hash,
      fitness_level,
      primary_goal,
      workout_frequency,
      equipment,
      focus_areas,
      health_considerations
    } = req.body;

    // Validate required fields
    if (!email || !password_hash || !fitness_level || !primary_goal || !workout_frequency) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create user
    const userQuery = `
      INSERT INTO users (email, password_hash, fitness_level, primary_goal, workout_frequency, equipment, focus_areas, health_considerations)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING id, email, fitness_level, primary_goal, workout_frequency
    `;

    const userResult = await pool.query(userQuery, [
      email,
      password_hash,
      fitness_level,
      primary_goal,
      workout_frequency,
      equipment || [],
      focus_areas || [],
      health_considerations || []
    ]);

    const user = userResult.rows[0];

    res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user.id,
        email: user.email,
        fitness_level: user.fitness_level,
        primary_goal: user.primary_goal,
        workout_frequency: user.workout_frequency
      }
    });

  } catch (error) {
    console.error('Error creating user:', error);
    
    if (error.code === '23505') { // Unique constraint violation
      return res.status(400).json({ error: 'Email already exists' });
    }
    
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user survey data
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const query = `
      SELECT id, email, fitness_level, primary_goal, workout_frequency, equipment, focus_areas, health_considerations
      FROM users
      WHERE id = $1
    `;

    const result = await pool.query(query, [userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);

  } catch (error) {
    console.error('Error fetching user data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 