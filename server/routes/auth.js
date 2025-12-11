import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../db/connection.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'campus-secret-key-change-in-production';

// Student Login
router.post('/student/login', async (req, res) => {
  const { student_id, password } = req.body;
  try {
    const result = await pool.query(
      `SELECT s.*, p.name as program_name 
       FROM students s 
       LEFT JOIN programs p ON s.program_id = p.id 
       WHERE s.student_id = $1`,
      [student_id]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const student = result.rows[0];
    
    // Check password (if no hash, allow any password for demo)
    if (student.password_hash) {
      const valid = await bcrypt.compare(password, student.password_hash);
      if (!valid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
    }
    
    const token = jwt.sign(
      { id: student.id, student_id: student.student_id, type: 'student' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    // Don't send password hash to client
    delete student.password_hash;
    
    res.json({ token, user: student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Staff Login
router.post('/staff/login', async (req, res) => {
  const { staff_id, password } = req.body;
  try {
    const result = await pool.query(
      'SELECT * FROM staff WHERE staff_id = $1',
      [staff_id]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const staff = result.rows[0];
    
    // Check password (if no hash, allow any password for demo)
    if (staff.password_hash) {
      const valid = await bcrypt.compare(password, staff.password_hash);
      if (!valid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
    }
    
    const token = jwt.sign(
      { id: staff.id, staff_id: staff.staff_id, type: 'staff' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    delete staff.password_hash;
    
    res.json({ token, user: staff });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify token and get current user
router.get('/me', async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.split(' ')[1];
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    if (decoded.type === 'student') {
      const result = await pool.query(
        `SELECT s.*, p.name as program_name 
         FROM students s 
         LEFT JOIN programs p ON s.program_id = p.id 
         WHERE s.id = $1`,
        [decoded.id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      const user = result.rows[0];
      delete user.password_hash;
      res.json({ type: 'student', user });
    } else if (decoded.type === 'staff') {
      const result = await pool.query('SELECT * FROM staff WHERE id = $1', [decoded.id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      const user = result.rows[0];
      delete user.password_hash;
      res.json({ type: 'staff', user });
    } else {
      res.status(400).json({ error: 'Invalid token type' });
    }
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// Set password (for demo/setup)
router.post('/student/set-password', async (req, res) => {
  const { student_id, password } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      'UPDATE students SET password_hash = $1 WHERE student_id = $2',
      [hash, student_id]
    );
    res.json({ message: 'Password set successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/staff/set-password', async (req, res) => {
  const { staff_id, password } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      'UPDATE staff SET password_hash = $1 WHERE staff_id = $2',
      [hash, staff_id]
    );
    res.json({ message: 'Password set successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
