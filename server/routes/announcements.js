import { Router } from 'express';
import pool from '../db/connection.js';

const router = Router();

// Get all announcements
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.*, s.first_name || ' ' || s.last_name as author_name
      FROM announcements a
      LEFT JOIN staff s ON a.author_id = s.id
      ORDER BY a.published_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single announcement
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM announcements WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Announcement not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create announcement
router.post('/', async (req, res) => {
  const { title, content, category, priority, target_audience, author_id, expires_at } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO announcements (title, content, category, priority, target_audience, author_id, expires_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [title, content, category, priority, target_audience, author_id, expires_at]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update announcement
router.put('/:id', async (req, res) => {
  const { title, content, category, priority, target_audience, expires_at } = req.body;
  try {
    const result = await pool.query(
      `UPDATE announcements SET title=$1, content=$2, category=$3, priority=$4, 
       target_audience=$5, expires_at=$6 WHERE id=$7 RETURNING *`,
      [title, content, category, priority, target_audience, expires_at, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete announcement
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM announcements WHERE id = $1', [req.params.id]);
    res.json({ message: 'Announcement deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
