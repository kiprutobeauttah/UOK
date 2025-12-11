import { Router } from 'express';
import pool from '../db/connection.js';

const router = Router();

// Get all news
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT n.*, s.first_name || ' ' || s.last_name as author_name
      FROM news n
      LEFT JOIN staff s ON n.author_id = s.id
      ORDER BY n.published_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single news article
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM news WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'News article not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create news
router.post('/', async (req, res) => {
  const { title, content, summary, category, image_url, author_id } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO news (title, content, summary, category, image_url, author_id)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, content, summary, category, image_url, author_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update news
router.put('/:id', async (req, res) => {
  const { title, content, summary, category, image_url } = req.body;
  try {
    const result = await pool.query(
      `UPDATE news SET title=$1, content=$2, summary=$3, category=$4, image_url=$5 
       WHERE id=$6 RETURNING *`,
      [title, content, summary, category, image_url, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete news
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM news WHERE id = $1', [req.params.id]);
    res.json({ message: 'News deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
