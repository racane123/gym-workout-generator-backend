import pool from './db/db.js';

const updateSchema = async () => {
  try {
    console.log('Updating database schema...');

    // Add name column if it doesn't exist
    const addNameColumn = `
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS name VARCHAR(255)
    `;
    
    await pool.query(addNameColumn);
    console.log('✅ Name column added to users table');

    console.log('Database schema updated successfully!');
  } catch (error) {
    console.error('Error updating schema:', error);
  } finally {
    await pool.end();
  }
};

updateSchema(); 