import { Router } from 'express';
import pool from '../db/connection.js';

const router = Router();

// Get all students
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.*, p.name as program_name 
      FROM students s 
      LEFT JOIN programs p ON s.program_id = p.id 
      ORDER BY s.last_name, s.first_name
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.*, p.name as program_name 
      FROM students s 
      LEFT JOIN programs p ON s.program_id = p.id 
      WHERE s.id = $1
    `, [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student's enrolled units
router.get('/:id/units', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT u.*, e.grade, e.status as enrollment_status
      FROM enrollments e
      JOIN units u ON e.unit_id = u.id
      WHERE e.student_id = $1
    `, [req.params.id]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create student
router.post('/', async (req, res) => {
  const { student_id, first_name, last_name, email, program_id, year } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO students (student_id, first_name, last_name, email, program_id, year)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [student_id, first_name, last_name, email, program_id, year]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update student
router.put('/:id', async (req, res) => {
  const { student_id, first_name, last_name, email, program_id, year, gpa, status } = req.body;
  try {
    const result = await pool.query(
      `UPDATE students SET student_id=$1, first_name=$2, last_name=$3, email=$4, 
       program_id=$5, year=$6, gpa=$7, status=$8, updated_at=now() WHERE id=$9 RETURNING *`,
      [student_id, first_name, last_name, email, program_id, year, gpa, status, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete student
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM students WHERE id = $1', [req.params.id]);
    res.json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
