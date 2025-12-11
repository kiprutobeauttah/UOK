import { Router } from 'express';
import pool from '../db/connection.js';

const router = Router();

// Get all programs
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM programs ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single program
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM programs WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Program not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create program
router.post('/', async (req, res) => {
  const { name, code, degree_type, department, duration, description, requirements } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO programs (name, code, degree_type, department, duration, description, requirements)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [name, code, degree_type, department, duration, description, requirements]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update program
router.put('/:id', async (req, res) => {
  const { name, code, degree_type, department, duration, description, requirements } = req.body;
  try {
    const result = await pool.query(
      `UPDATE programs SET name=$1, code=$2, degree_type=$3, department=$4, duration=$5, 
       description=$6, requirements=$7, updated_at=now() WHERE id=$8 RETURNING *`,
      [name, code, degree_type, department, duration, description, requirements, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete program
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM programs WHERE id = $1', [req.params.id]);
    res.json({ message: 'Program deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
