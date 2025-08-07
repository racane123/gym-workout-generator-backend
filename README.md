# Gym Workout Generator Backend

A Node.js/Express.js backend for generating personalized workout routines based on user survey data.

## Features

- User survey data collection
- Personalized workout routine generation
- Exercise library management
- Workout logging and tracking
- PostgreSQL database integration

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

1. Create a PostgreSQL database named `gym`
2. Update the `.env` file with your database credentials:

```env
PORT = 5000
DB_HOST = localhost
DB_PORT = 5432
DB_USER = your_username
DB_PASSWORD = your_password
DB_NAME = gym
DB_URL = postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}
```

### 3. Initialize Database

```bash
npm run setup
```

This will:
- Create all necessary tables
- Seed the database with sample exercises

### 4. Start the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Survey Routes

- `GET /api/survey/questions` - Get survey options
- `POST /api/survey/submit` - Submit user survey data
- `GET /api/survey/user/:userId` - Get user survey data

### Workout Routes

- `POST /api/workout/generate` - Generate workout routine
- `GET /api/workout/user/:userId` - Get user's workout routine
- `GET /api/workout/exercises` - Get exercise library (with filters)
- `POST /api/workout/log` - Log workout session
- `GET /api/workout/history/:userId` - Get workout history

### Health Check

- `GET /health` - Server health check

## Database Schema

### Users Table
- Stores user survey data and preferences
- Includes fitness level, goals, equipment, etc.

### Exercises Table
- Comprehensive exercise library
- Includes difficulty, equipment requirements, muscle groups

### Workout Routines Table
- Stores generated workout routines as JSON
- Linked to users

### Workout Logs Table
- Tracks completed workout sessions
- Stores performance data

## Example Usage

### 1. Get Survey Options
```bash
curl http://localhost:5000/api/survey/questions
```

### 2. Submit Survey
```bash
curl -X POST http://localhost:5000/api/survey/submit \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password_hash": "hashed_password",
    "fitness_level": "Beginner",
    "primary_goal": "Muscle Gain",
    "workout_frequency": 3,
    "equipment": ["Dumbbells", "Bodyweight"],
    "focus_areas": ["Upper Body", "Core"],
    "health_considerations": ["None"]
  }'
```

### 3. Generate Workout
```bash
curl -X POST http://localhost:5000/api/workout/generate \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "fitness_level": "Beginner",
    "primary_goal": "Muscle Gain",
    "workout_frequency": 3,
    "equipment": ["Dumbbells", "Bodyweight"],
    "focus_areas": ["Upper Body", "Core"],
    "health_considerations": ["None"]
  }'
```

## Project Structure

```
backend/
├── db/
│   ├── db.js          # Database connection
│   ├── schema.sql     # Database schema
│   └── seed.js        # Exercise seed data
├── routes/
│   ├── survey.js      # Survey routes
│   └── workout.js     # Workout routes
├── index.js           # Main server file
├── setup.js           # Database setup script
├── package.json       # Dependencies and scripts
└── .env              # Environment variables
```

## Development

- The server uses ES modules (`"type": "module"`)
- Database queries use parameterized statements for security
- CORS is enabled for frontend integration
- Error handling middleware is included 