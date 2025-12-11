import { Router } from 'express';
import pool from '../db/connection.js';

const router = Router();

// Get all books
router.get('/books', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books ORDER BY title');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single book
router.get('/books/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create book
router.post('/books', async (req, res) => {
  const { isbn, title, author, publisher, category, copies_total, location } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO books (isbn, title, author, publisher, category, copies_total, copies_available, location)
       VALUES ($1, $2, $3, $4, $5, $6, $6, $7) RETURNING *`,
      [isbn, title, author, publisher, category, copies_total, location]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update book
router.put('/books/:id', async (req, res) => {
  const { isbn, title, author, publisher, category, copies_total, copies_available, location } = req.body;
  try {
    const result = await pool.query(
      `UPDATE books SET isbn=$1, title=$2, author=$3, publisher=$4, category=$5, 
       copies_total=$6, copies_available=$7, location=$8 WHERE id=$9 RETURNING *`,
      [isbn, title, author, publisher, category, copies_total, copies_available, location, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete book
router.delete('/books/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM books WHERE id = $1', [req.params.id]);
    res.json({ message: 'Book deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get borrowings for a student
router.get('/borrowings/student/:studentId', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT br.*, b.title, b.author, b.isbn
      FROM borrowings br
      JOIN books b ON br.book_id = b.id
      WHERE br.student_id = $1
      ORDER BY br.borrowed_at DESC
    `, [req.params.studentId]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Borrow a book
router.post('/borrow', async (req, res) => {
  const { book_id, student_id, due_date } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    // Check availability
    const book = await client.query('SELECT copies_available FROM books WHERE id = $1', [book_id]);
    if (book.rows[0].copies_available < 1) {
      throw new Error('Book not available');
    }
    
    // Create borrowing record
    const result = await client.query(
      `INSERT INTO borrowings (book_id, student_id, due_date) VALUES ($1, $2, $3) RETURNING *`,
      [book_id, student_id, due_date]
    );
    
    // Update book availability
    await client.query('UPDATE books SET copies_available = copies_available - 1 WHERE id = $1', [book_id]);
    
    await client.query('COMMIT');
    res.status(201).json(result.rows[0]);
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
});

// Renew a book (extend due date by 14 days)
router.post('/renew/:borrowingId', async (req, res) => {
  try {
    // Check if book is already returned
    const borrowing = await pool.query(
      'SELECT * FROM borrowings WHERE id = $1',
      [req.params.borrowingId]
    );
    
    if (borrowing.rows.length === 0) {
      return res.status(404).json({ error: 'Borrowing record not found' });
    }
    
    if (borrowing.rows[0].status === 'returned') {
      return res.status(400).json({ error: 'Cannot renew a returned book' });
    }
    
    // Extend due date by 14 days from current due date
    const result = await pool.query(
      `UPDATE borrowings SET due_date = due_date + INTERVAL '14 days' WHERE id = $1 RETURNING *`,
      [req.params.borrowingId]
    );
    
    res.json({ message: 'Book renewed successfully', borrowing: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Return a book
router.post('/return/:borrowingId', async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    // Get borrowing record
    const borrowing = await client.query('SELECT book_id FROM borrowings WHERE id = $1', [req.params.borrowingId]);
    if (borrowing.rows.length === 0) {
      throw new Error('Borrowing record not found');
    }
    
    // Update borrowing status
    await client.query(
      `UPDATE borrowings SET returned_at = now(), status = 'returned' WHERE id = $1`,
      [req.params.borrowingId]
    );
    
    // Update book availability
    await client.query(
      'UPDATE books SET copies_available = copies_available + 1 WHERE id = $1',
      [borrowing.rows[0].book_id]
    );
    
    await client.query('COMMIT');
    res.json({ message: 'Book returned successfully' });
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
});

export default router;
