# Postman Testing Guide for Gym Workout Generator API

## 🚀 Quick Start

1. **Import the Collection**: 
   - Open Postman
   - Click "Import" 
   - Select the `postman_collection.json` file from the backend folder

2. **Start the Server**:
   ```bash
   cd backend
   npm run dev
   ```

3. **Test the endpoints in order** (see below)

## 📋 Testing Sequence

### 1. Health Check
- **Request**: `GET /health`
- **Expected Response**: 
  ```json
  {
    "status": "OK",
    "message": "Gym Workout Generator API is running",
    "timestamp": "2024-01-15T..."
  }
  ```

### 2. Get Survey Questions
- **Request**: `GET /api/survey/questions`
- **Expected Response**: Survey options including fitness levels, goals, equipment, etc.

### 3. Submit User Survey
- **Request**: `POST /api/survey/submit`
- **Body**: 
  ```json
  {
    "email": "test@example.com",
    "password_hash": "hashed_password_123",
    "fitness_level": "Beginner",
    "primary_goal": "Muscle Gain",
    "workout_frequency": 3,
    "equipment": ["Dumbbells", "Bodyweight"],
    "focus_areas": ["Upper Body", "Core"],
    "health_considerations": ["None"]
  }
  ```
- **Expected Response**: User created with ID

### 4. Get User Survey Data
- **Request**: `GET /api/survey/user/1`
- **Expected Response**: User data for ID 1

### 5. Get All Exercises
- **Request**: `GET /api/workout/exercises`
- **Expected Response**: Array of 16 exercises

### 6. Test Exercise Filters
- **Request**: `GET /api/workout/exercises?muscle_group=Chest`
- **Expected Response**: Only chest exercises

- **Request**: `GET /api/workout/exercises?difficulty=Beginner`
- **Expected Response**: Only beginner exercises

- **Request**: `GET /api/workout/exercises?equipment=Dumbbells`
- **Expected Response**: Only dumbbell exercises

### 7. Generate Workout Routine
- **Request**: `POST /api/workout/generate`
- **Body**:
  ```json
  {
    "user_id": 1,
    "fitness_level": "Beginner",
    "primary_goal": "Muscle Gain",
    "workout_frequency": 3,
    "equipment": ["Dumbbells", "Bodyweight"],
    "focus_areas": ["Upper Body", "Core"],
    "health_considerations": ["None"]
  }
  ```
- **Expected Response**: Generated workout routine with exercises

### 8. Get User Workout Routine
- **Request**: `GET /api/workout/user/1`
- **Expected Response**: User's latest workout routine

### 9. Log Workout Session
- **Request**: `POST /api/workout/log`
- **Body**:
  ```json
  {
    "user_id": 1,
    "routine_id": 1,
    "workout_date": "2024-01-15",
    "log_data": {
      "exercises": [
        {
          "name": "Push-ups",
          "sets": 3,
          "reps": 12,
          "weight": null
        },
        {
          "name": "Bicep Curls",
          "sets": 3,
          "reps": 15,
          "weight": 20
        }
      ],
      "duration": 45,
      "notes": "Great workout!"
    }
  }
  ```

### 10. Get Workout History
- **Request**: `GET /api/workout/history/1`
- **Expected Response**: User's workout history

## 🔧 Troubleshooting

### Common Issues:

1. **Server not running**:
   - Make sure you ran `npm run dev` in the backend folder
   - Check that the server is running on port 5000

2. **Database connection error**:
   - Ensure PostgreSQL is running
   - Check your `.env` file has correct database credentials
   - Run `npm run setup` to initialize the database

3. **404 errors**:
   - Verify the base URL is `http://localhost:5000`
   - Check that the server is running

4. **500 errors**:
   - Check the server console for error messages
   - Ensure the database is properly set up

## 📊 Expected Data

### Exercise Categories Available:
- **Muscle Groups**: Chest, Back, Shoulders, Biceps, Triceps, Legs, Core, Cardio
- **Difficulty Levels**: Beginner, Intermediate, Advanced
- **Equipment**: Bodyweight, Dumbbells, Barbell, Pull-up Bar, Bench, Machine, Full Gym

### Survey Options:
- **Fitness Levels**: Beginner, Intermediate, Advanced
- **Primary Goals**: Muscle Gain, Fat Loss, Strength, Endurance
- **Workout Frequencies**: 1-7 days per week
- **Focus Areas**: Upper Body, Lower Body, Core, Chest, Back, Shoulders, Arms, Legs, Full Body
- **Health Considerations**: Knee pain, Shoulder issues, Back problems, Wrist pain, Ankle issues, None

## ✅ Success Criteria

All tests should return:
- ✅ **200/201 status codes** for successful requests
- ✅ **Proper JSON responses** with expected data structure
- ✅ **No database errors** in server console
- ✅ **Exercise filtering** works correctly
- ✅ **Workout generation** creates personalized routines
- ✅ **Data persistence** (created users and routines remain in database) 