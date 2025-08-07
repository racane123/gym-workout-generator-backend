import pool from './db/db.js';

const testDatabase = async () => {
  try {
    console.log('Testing database connection...');
    
    // Test basic connection
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Database connected successfully!');
    console.log('Current time from DB:', result.rows[0].current_time);
    
    // Test if tables exist
    const tablesResult = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    
    console.log('\n📋 Available tables:');
    tablesResult.rows.forEach(row => {
      console.log(`  - ${row.table_name}`);
    });
    
    // Test exercises table
    if (tablesResult.rows.some(row => row.table_name === 'exercises')) {
      const exercisesCount = await pool.query('SELECT COUNT(*) as count FROM exercises');
      console.log(`\n💪 Exercises in database: ${exercisesCount.rows[0].count}`);
    } else {
      console.log('\n⚠️  Exercises table not found. Run "npm run setup" to create tables and seed data.');
    }
    
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('\nPlease check your .env file and make sure PostgreSQL is running.');
  } finally {
    await pool.end();
  }
};

testDatabase(); 