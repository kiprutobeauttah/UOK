import { Router } from 'express';
import pool from '../db/connection.js';

const router = Router();

// Get all calendar events
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM academic_calendar ORDER BY start_date');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get events by semester
router.get('/semester/:semester', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM academic_calendar WHERE semester = $1 ORDER BY start_date',
      [req.params.semester]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single event
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM academic_calendar WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create event
router.post('/', async (req, res) => {
  const { title, description, event_type, start_date, end_date, semester } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO academic_calendar (title, description, event_type, start_date, end_date, semester)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, description, event_type, start_date, end_date, semester]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update event
router.put('/:id', async (req, res) => {
  const { title, description, event_type, start_date, end_date, semester } = req.body;
  try {
    const result = await pool.query(
      `UPDATE academic_calendar SET title=$1, description=$2, event_type=$3, 
       start_date=$4, end_date=$5, semester=$6 WHERE id=$7 RETURNING *`,
      [title, description, event_type, start_date, end_date, semester, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete event
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM academic_calendar WHERE id = $1', [req.params.id]);
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
