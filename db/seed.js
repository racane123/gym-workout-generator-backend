import pool from './db.js';

const exercises = [
  // Upper Body - Push
  {
    name: 'Push-ups',
    target_muscle_group: 'Chest',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Beginner',
    rep_set_suggestion: '3 sets of 10-15 reps',
    description: 'A classic bodyweight exercise that targets chest, shoulders, and triceps',
    image_url: 'https://example.com/pushups.jpg',
    video_url: 'https://example.com/pushups-video.mp4'
  },
  {
    name: 'Bench Press',
    target_muscle_group: 'Chest',
    equipment_required: ['Barbell', 'Bench'],
    difficulty_level: 'Intermediate',
    rep_set_suggestion: '4 sets of 8-12 reps',
    description: 'Compound exercise for chest development using barbell',
    image_url: 'https://example.com/bench-press.jpg',
    video_url: 'https://example.com/bench-press-video.mp4'
  },
  {
    name: 'Dumbbell Shoulder Press',
    target_muscle_group: 'Shoulders',
    equipment_required: ['Dumbbells'],
    difficulty_level: 'Intermediate',
    rep_set_suggestion: '3 sets of 10-12 reps',
    description: 'Overhead press using dumbbells for shoulder strength',
    image_url: 'https://example.com/shoulder-press.jpg',
    video_url: 'https://example.com/shoulder-press-video.mp4'
  },
  {
    name: 'Tricep Dips',
    target_muscle_group: 'Triceps',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Beginner',
    rep_set_suggestion: '3 sets of 8-12 reps',
    description: 'Bodyweight exercise targeting triceps',
    image_url: 'https://example.com/tricep-dips.jpg',
    video_url: 'https://example.com/tricep-dips-video.mp4'
  },

  // Upper Body - Pull
  {
    name: 'Pull-ups',
    target_muscle_group: 'Back',
    equipment_required: ['Pull-up Bar'],
    difficulty_level: 'Intermediate',
    rep_set_suggestion: '3 sets of 5-10 reps',
    description: 'Compound upper body exercise for back and biceps',
    image_url: 'https://example.com/pullups.jpg',
    video_url: 'https://example.com/pullups-video.mp4'
  },
  {
    name: 'Bent-over Rows',
    target_muscle_group: 'Back',
    equipment_required: ['Dumbbells'],
    difficulty_level: 'Intermediate',
    rep_set_suggestion: '3 sets of 10-12 reps',
    description: 'Dumbbell rows for back development',
    image_url: 'https://example.com/bent-over-rows.jpg',
    video_url: 'https://example.com/bent-over-rows-video.mp4'
  },
  {
    name: 'Bicep Curls',
    target_muscle_group: 'Biceps',
    equipment_required: ['Dumbbells'],
    difficulty_level: 'Beginner',
    rep_set_suggestion: '3 sets of 12-15 reps',
    description: 'Isolation exercise for bicep development',
    image_url: 'https://example.com/bicep-curls.jpg',
    video_url: 'https://example.com/bicep-curls-video.mp4'
  },

  // Lower Body
  {
    name: 'Squats',
    target_muscle_group: 'Legs',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Beginner',
    rep_set_suggestion: '3 sets of 15-20 reps',
    description: 'Fundamental lower body exercise',
    image_url: 'https://example.com/squats.jpg',
    video_url: 'https://example.com/squats-video.mp4'
  },
  {
    name: 'Deadlift',
    target_muscle_group: 'Legs',
    equipment_required: ['Barbell'],
    difficulty_level: 'Advanced',
    rep_set_suggestion: '4 sets of 5-8 reps',
    description: 'Compound exercise for overall strength',
    image_url: 'https://example.com/deadlift.jpg',
    video_url: 'https://example.com/deadlift-video.mp4'
  },
  {
    name: 'Lunges',
    target_muscle_group: 'Legs',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Beginner',
    rep_set_suggestion: '3 sets of 10 reps per leg',
    description: 'Unilateral leg exercise for balance and strength',
    image_url: 'https://example.com/lunges.jpg',
    video_url: 'https://example.com/lunges-video.mp4'
  },
  {
    name: 'Leg Press',
    target_muscle_group: 'Legs',
    equipment_required: ['Machine'],
    difficulty_level: 'Intermediate',
    rep_set_suggestion: '3 sets of 10-12 reps',
    description: 'Machine-based leg exercise',
    image_url: 'https://example.com/leg-press.jpg',
    video_url: 'https://example.com/leg-press-video.mp4'
  },

  // Core
  {
    name: 'Plank',
    target_muscle_group: 'Core',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Beginner',
    rep_set_suggestion: '3 sets of 30-60 seconds',
    description: 'Isometric core exercise',
    image_url: 'https://example.com/plank.jpg',
    video_url: 'https://example.com/plank-video.mp4'
  },
  {
    name: 'Crunches',
    target_muscle_group: 'Core',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Beginner',
    rep_set_suggestion: '3 sets of 15-20 reps',
    description: 'Basic abdominal exercise',
    image_url: 'https://example.com/crunches.jpg',
    video_url: 'https://example.com/crunches-video.mp4'
  },
  {
    name: 'Russian Twists',
    target_muscle_group: 'Core',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Intermediate',
    rep_set_suggestion: '3 sets of 20 reps',
    description: 'Rotational core exercise',
    image_url: 'https://example.com/russian-twists.jpg',
    video_url: 'https://example.com/russian-twists-video.mp4'
  },

  // Cardio
  {
    name: 'Jumping Jacks',
    target_muscle_group: 'Cardio',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Beginner',
    rep_set_suggestion: '3 sets of 30 seconds',
    description: 'Basic cardio exercise',
    image_url: 'https://example.com/jumping-jacks.jpg',
    video_url: 'https://example.com/jumping-jacks-video.mp4'
  },
  {
    name: 'Burpees',
    target_muscle_group: 'Cardio',
    equipment_required: ['Bodyweight'],
    difficulty_level: 'Advanced',
    rep_set_suggestion: '3 sets of 10 reps',
    description: 'High-intensity full-body exercise',
    image_url: 'https://example.com/burpees.jpg',
    video_url: 'https://example.com/burpees-video.mp4'
  }
];

const seedExercises = async () => {
  try {
    console.log('Starting to seed exercises...');
    
    for (const exercise of exercises) {
      const query = `
        INSERT INTO exercises (name, target_muscle_group, equipment_required, difficulty_level, rep_set_suggestion, description, image_url, video_url)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      `;
      
      await pool.query(query, [
        exercise.name,
        exercise.target_muscle_group,
        exercise.equipment_required,
        exercise.difficulty_level,
        exercise.rep_set_suggestion,
        exercise.description,
        exercise.image_url,
        exercise.video_url
      ]);
    }
    
    console.log('Exercises seeded successfully!');
  } catch (error) {
    console.error('Error seeding exercises:', error);
  }
};

export default seedExercises; 