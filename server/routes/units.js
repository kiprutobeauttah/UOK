import { Router } from 'express';
import pool from '../db/connection.js';

const router = Router();

// Get all units
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT u.*, p.name as program_name 
      FROM units u 
      LEFT JOIN programs p ON u.program_id = p.id 
      ORDER BY u.code
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get units by school
router.get('/school/:school', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT u.*, p.name as program_name 
      FROM units u 
      LEFT JOIN programs p ON u.program_id = p.id 
      WHERE u.school = $1
      ORDER BY u.code
    `, [req.params.school]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single unit
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM units WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Unit not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create unit
router.post('/', async (req, res) => {
  const { code, name, description, credits, hours, department, school, level, prerequisites, objectives, assessment, instructor, schedule, capacity, semester, program_id } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO units (code, name, description, credits, hours, department, school, level, prerequisites, objectives, assessment, instructor, schedule, capacity, semester, program_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16) RETURNING *`,
      [code, name, description, credits, hours, department, school, level, prerequisites, objectives, assessment, instructor, schedule, capacity, semester, program_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update unit
router.put('/:id', async (req, res) => {
  const { code, name, description, credits, hours, department, school, level, prerequisites, objectives, assessment, instructor, schedule, capacity, semester, program_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE units SET code=$1, name=$2, description=$3, credits=$4, hours=$5, department=$6, 
       school=$7, level=$8, prerequisites=$9, objectives=$10, assessment=$11, instructor=$12, 
       schedule=$13, capacity=$14, semester=$15, program_id=$16, updated_at=now() 
       WHERE id=$17 RETURNING *`,
      [code, name, description, credits, hours, department, school, level, prerequisites, objectives, assessment, instructor, schedule, capacity, semester, program_id, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete unit
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM units WHERE id = $1', [req.params.id]);
    res.json({ message: 'Unit deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
