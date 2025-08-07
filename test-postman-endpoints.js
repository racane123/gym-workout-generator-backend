const BASE_URL = 'http://localhost:5000';

const testEndpoints = async () => {
  console.log('🧪 Testing Postman Endpoints...\n');

  try {
    // 1. Health Check
    console.log('1. Testing Health Check...');
    const healthResponse = await fetch(`${BASE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health Check:', healthData.status);

    // 2. Get Survey Questions
    console.log('\n2. Testing Survey Questions...');
    const surveyResponse = await fetch(`${BASE_URL}/api/survey/questions`);
    const surveyData = await surveyResponse.json();
    console.log('✅ Survey Questions:', Object.keys(surveyData));

    // 3. Submit User Survey
    console.log('\n3. Testing Submit User Survey...');
    const submitSurveyResponse = await fetch(`${BASE_URL}/api/survey/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin123@email.com',
        password_hash: 'admin123',
        fitness_level: 'Beginner',
        primary_goal: 'Muscle Gain',
        workout_frequency: 3,
        equipment: ['Dumbbells', 'Bodyweight'],
        focus_areas: ['Upper Body', 'Core'],
        health_considerations: ['None']
      })
    });
    const submitData = await submitSurveyResponse.json();
    console.log('✅ User Created:', submitData.message);
    const userId = submitData.user.id;

    // 4. Get User Survey Data
    console.log('\n4. Testing Get User Survey Data...');
    const userResponse = await fetch(`${BASE_URL}/api/survey/user/${userId}`);
    const userData = await userResponse.json();
    console.log('✅ User Data Retrieved:', userData.email);

    // 5. Get All Exercises
    console.log('\n5. Testing Get All Exercises...');
    const exercisesResponse = await fetch(`${BASE_URL}/api/workout/exercises`);
    const exercisesData = await exercisesResponse.json();
    console.log(`✅ Exercises Retrieved: ${exercisesData.length} exercises`);

    // 6. Test Exercise Filters
    console.log('\n6. Testing Exercise Filters...');
    const chestExercisesResponse = await fetch(`${BASE_URL}/api/workout/exercises?muscle_group=Chest`);
    const chestExercises = await chestExercisesResponse.json();
    console.log(`✅ Chest Exercises: ${chestExercises.length} exercises`);

    const beginnerExercisesResponse = await fetch(`${BASE_URL}/api/workout/exercises?difficulty=Beginner`);
    const beginnerExercises = await beginnerExercisesResponse.json();
    console.log(`✅ Beginner Exercises: ${beginnerExercises.length} exercises`);

    // 7. Generate Workout Routine
    console.log('\n7. Testing Generate Workout Routine...');
    const generateResponse = await fetch(`${BASE_URL}/api/workout/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        fitness_level: 'Beginner',
        primary_goal: 'Muscle Gain',
        workout_frequency: 3,
        equipment: ['Dumbbells', 'Bodyweight'],
        focus_areas: ['Upper Body', 'Core'],
        health_considerations: ['None']
      })
    });
    const generateData = await generateResponse.json();
    console.log('✅ Workout Generated:', generateData.message);
    const routineId = generateData.routine_id;

    // 8. Get User Workout Routine
    console.log('\n8. Testing Get User Workout Routine...');
    const routineResponse = await fetch(`${BASE_URL}/api/workout/user/${userId}`);
    const routineData = await routineResponse.json();
    console.log('✅ Workout Routine Retrieved:', routineData.id);

    // 9. Log Workout Session
    console.log('\n9. Testing Log Workout Session...');
    const logResponse = await fetch(`${BASE_URL}/api/workout/log`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        routine_id: routineId,
        workout_date: '2024-01-15',
        log_data: {
          exercises: [
            {
              name: 'Push-ups',
              sets: 3,
              reps: 12,
              weight: null
            },
            {
              name: 'Bicep Curls',
              sets: 3,
              reps: 15,
              weight: 20
            }
          ],
          duration: 45,
          notes: 'Great workout!'
        }
      })
    });
    const logData = await logResponse.json();
    console.log('✅ Workout Logged:', logData.message);

    // 10. Get Workout History
    console.log('\n10. Testing Get Workout History...');
    const historyResponse = await fetch(`${BASE_URL}/api/workout/history/${userId}`);
    const historyData = await historyResponse.json();
    console.log(`✅ Workout History Retrieved: ${historyData.length} entries`);

    console.log('\n🎉 All Postman endpoints tested successfully!');
    console.log('\n📋 Summary:');
    console.log(`   - User ID: ${userId}`);
    console.log(`   - Routine ID: ${routineId}`);
    console.log(`   - Exercises in database: ${exercisesData.length}`);
    console.log(`   - Workout history entries: ${historyData.length}`);

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\nMake sure the server is running with: npm run dev');
  }
};

testEndpoints(); 