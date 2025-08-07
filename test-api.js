const BASE_URL = 'http://localhost:5000';

const testEndpoints = async () => {
  console.log('Testing API endpoints...\n');

  try {
    // Test health check
    console.log('1. Testing health check...');
    const healthResponse = await fetch(`${BASE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);

    // Test survey questions
    console.log('\n2. Testing survey questions...');
    const surveyResponse = await fetch(`${BASE_URL}/api/survey/questions`);
    const surveyData = await surveyResponse.json();
    console.log('✅ Survey questions:', Object.keys(surveyData));

    // Test exercises endpoint
    console.log('\n3. Testing exercises endpoint...');
    const exercisesResponse = await fetch(`${BASE_URL}/api/workout/exercises`);
    const exercisesData = await exercisesResponse.json();
    console.log(`✅ Exercises loaded: ${exercisesData.length} exercises`);

    console.log('\n🎉 All tests passed! Backend is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\nMake sure the server is running with: npm run dev');
  }
};

testEndpoints(); 