import pool from './connection.js';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function seedAnnouncements() {
  try {
    const sql = fs.readFileSync(join(__dirname, 'seed-announcements.sql'), 'utf8');
    await pool.query(sql);
    console.log('✅ Announcements seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding announcements:', error.message);
    process.exit(1);
  }
}

seedAnnouncements();