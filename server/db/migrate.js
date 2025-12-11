import pg from 'pg';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '..', '.env') });

const { Pool } = pg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://root@localhost:26257/campus?sslmode=disable',
});

async function migrate() {
  console.log('Running database migrations...');
  
  try {
    // Add missing columns to units table
    const unitColumns = [
      { name: 'hours', type: 'VARCHAR(50)' },
      { name: 'school', type: 'VARCHAR(100)' },
      { name: 'level', type: 'VARCHAR(50)' },
      { name: 'prerequisites', type: 'VARCHAR(255)' },
      { name: 'objectives', type: 'TEXT[]' },
      { name: 'assessment', type: 'VARCHAR(500)' }
    ];
    
    for (const col of unitColumns) {
      try {
        await pool.query(`ALTER TABLE units ADD COLUMN IF NOT EXISTS ${col.name} ${col.type}`);
        console.log(`Added column units.${col.name}`);
      } catch (e) {
        if (!e.message.includes('already exists')) {
          console.log(`Column units.${col.name} may already exist`);
        }
      }
    }

    // Add missing columns to staff table
    const staffColumns = [
      { name: 'password_hash', type: 'VARCHAR(255)' },
      { name: 'school', type: 'VARCHAR(100)' },
      { name: 'staff_type', type: "VARCHAR(50) DEFAULT 'faculty'" }
    ];
    
    for (const col of staffColumns) {
      try {
        await pool.query(`ALTER TABLE staff ADD COLUMN IF NOT EXISTS ${col.name} ${col.type}`);
        console.log(`Added column staff.${col.name}`);
      } catch (e) {
        if (!e.message.includes('already exists')) {
          console.log(`Column staff.${col.name} may already exist`);
        }
      }
    }

    // Create staff_units table if not exists
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS staff_units (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
          unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
          role VARCHAR(50) DEFAULT 'instructor',
          assigned_at TIMESTAMPTZ DEFAULT now(),
          UNIQUE(staff_id, unit_id)
        )
      `);
      console.log('Created staff_units table');
    } catch (e) {
      console.log('staff_units table may already exist');
    }

    console.log('Migration completed successfully!');
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    await pool.end();
    process.exit(1);
  }
}

migrate();
