import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import pool from './connection.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function initDatabase() {
  try {
    // Create database if not exists
    await pool.query(`CREATE DATABASE IF NOT EXISTS campus`);
    console.log('Database "campus" ready');

    // Read and execute schema
    const schemaPath = join(__dirname, 'schema.sql');
    const schema = readFileSync(schemaPath, 'utf-8');
    
    await pool.query(schema);
    console.log('Schema created successfully');

    // Seed some initial data
    await seedData();
    
    console.log('Database initialization complete!');
    process.exit(0);
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  }
}

async function seedData() {
  // Insert sample programs
  const programs = [
    ['Computer Science', 'CS', 'Bachelor of Science', 'Engineering', '4 years', 'Study of computation and information processing'],
    ['Business Administration', 'BA', 'Bachelor of Arts', 'Business', '4 years', 'Comprehensive business education'],
    ['Mechanical Engineering', 'ME', 'Bachelor of Science', 'Engineering', '4 years', 'Design and manufacturing of mechanical systems'],
  ];

  for (const p of programs) {
    await pool.query(`
      INSERT INTO programs (name, code, degree_type, department, duration, description)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (code) DO NOTHING
    `, p);
  }
  console.log('Programs seeded');

  // Insert sample units
  const units = [
    ['CS101', 'Introduction to Programming', 'Learn programming fundamentals', 3, '3 hours/week', 'Computing', 'undergraduate', 'None', 'Dr. Smith', 'MWF 9:00-10:00', 30],
    ['CS201', 'Data Structures', 'Advanced data organization', 4, '4 hours/week', 'Computing', 'undergraduate', 'CS101', 'Dr. Johnson', 'TTh 11:00-12:30', 25],
    ['ENG101', 'Engineering Mathematics I', 'Calculus and linear algebra', 4, '4 hours/week', 'Engineering', 'undergraduate', 'None', 'Prof. Williams', 'MWF 10:00-11:00', 40],
  ];

  for (const u of units) {
    await pool.query(`
      INSERT INTO units (code, name, description, credits, hours, school, level, prerequisites, instructor, schedule, capacity)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      ON CONFLICT (code) DO NOTHING
    `, u);
  }
  console.log('Units seeded');
}

initDatabase();
