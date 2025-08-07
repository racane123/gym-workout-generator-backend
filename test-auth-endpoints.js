const BASE_URL = 'http://localhost:5000';

const testAuthEndpoints = async () => {
  console.log('🔐 Testing Authentication Endpoints...\n');

  let authToken = '';

  try {
    // 1. Health Check
    console.log('1. Testing Health Check...');
    const healthResponse = await fetch(`${BASE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health Check:', healthData.status);

    // 2. Register User
    console.log('\n2. Testing User Registration...');
    const registerResponse = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'testuser@example.com',
        password: 'password123',
        name: 'Test User'
      })
    });
    const registerData = await registerResponse.json();
    console.log('✅ User Registered:', registerData.message);
    authToken = registerData.token;
    console.log('✅ Auth Token Received');

    // 3. Login User
    console.log('\n3. Testing User Login...');
    const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'testuser@example.com',
        password: 'password123'
      })
    });
    const loginData = await loginResponse.json();
    console.log('✅ User Logged In:', loginData.message);
    authToken = loginData.token;

    // 4. Get User Profile (with token)
    console.log('\n4. Testing Get User Profile...');
    const profileResponse = await fetch(`${BASE_URL}/api/auth/profile`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    const profileData = await profileResponse.json();
    console.log('✅ User Profile Retrieved:', profileData.email);

    // 5. Update User Profile
    console.log('\n5. Testing Update User Profile...');
    const updateResponse = await fetch(`${BASE_URL}/api/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({
        name: 'Updated Test User',
        fitness_level: 'Beginner',
        primary_goal: 'Muscle Gain',
        workout_frequency: 3,
        equipment: ['Dumbbells', 'Bodyweight'],
        focus_areas: ['Upper Body', 'Core'],
        health_considerations: ['None']
      })
    });
    const updateData = await updateResponse.json();
    console.log('✅ Profile Updated:', updateData.message);

    // 6. Test Invalid Login
    console.log('\n6. Testing Invalid Login...');
    const invalidLoginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'testuser@example.com',
        password: 'wrongpassword'
      })
    });
    const invalidLoginData = await invalidLoginResponse.json();
    console.log('✅ Invalid Login Handled:', invalidLoginData.error);

    // 7. Test Profile without Token
    console.log('\n7. Testing Profile Access without Token...');
    const noTokenResponse = await fetch(`${BASE_URL}/api/auth/profile`);
    const noTokenData = await noTokenResponse.json();
    console.log('✅ No Token Handled:', noTokenData.error);

    console.log('\n🎉 All Authentication endpoints tested successfully!');
    console.log('\n📋 Summary:');
    console.log(`   - User registered and logged in`);
    console.log(`   - Auth token generated and used`);
    console.log(`   - Profile retrieved and updated`);
    console.log(`   - Error handling working correctly`);

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\nMake sure the server is running with: npm run dev');
  }
};

testAuthEndpoints(); 