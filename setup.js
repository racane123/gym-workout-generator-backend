import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from './db/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const setupDatabase = async () => {
  try {
    console.log('Setting up database...');

    // Read and execute schema
    const schemaPath = path.join(__dirname, 'db', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('Creating tables...');
    await pool.query(schema);
    console.log('Tables created successfully!');

    // Seed exercises
    console.log('Seeding exercises...');
    
    // Import and run the seed function
    const { default: seedExercises } = await import('./db/seed.js');
    await seedExercises();

    console.log('Database setup completed successfully!');
  } catch (error) {
    console.error('Error setting up database:', error);
  } finally {
    await pool.end();
  }
};

// Run setup
setupDatabase(); 