import { Router } from 'express';
import bcrypt from 'bcryptjs';
import pool from '../db/connection.js';

const router = Router();

// Generate application number
const generateAppNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `APP${year}${random}`;
};

// Generate student registration number
const generateRegNumber = async () => {
  const year = new Date().getFullYear();
  const result = await pool.query('SELECT COUNT(*) FROM students');
  const count = parseInt(result.rows[0].count) + 1;
  return `UOK/${year}/${count.toString().padStart(5, '0')}`;
};

// Get all applications (admin)
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    let query = `
      SELECT a.*, p.name as program_name_ref 
      FROM applications a 
      LEFT JOIN programs p ON a.program_id = p.id 
      ORDER BY a.submitted_at DESC
    `;
    if (status && status !== 'all') {
      query = `
        SELECT a.*, p.name as program_name_ref 
        FROM applications a 
        LEFT JOIN programs p ON a.program_id = p.id 
        WHERE a.status = $1
        ORDER BY a.submitted_at DESC
      `;
      const result = await pool.query(query, [status]);
      return res.json(result.rows);
    }
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get application by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.*, p.name as program_name_ref 
       FROM applications a 
       LEFT JOIN programs p ON a.program_id = p.id 
       WHERE a.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Check application status by number
router.get('/status/:appNumber', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT application_number, first_name, last_name, email, phone, program_name, status, submitted_at, reviewed_at
       FROM applications WHERE application_number = $1`,
      [req.params.appNumber]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    const application = result.rows[0];
    
    // If approved, get the student registration number
    if (application.status === 'approved') {
      const studentResult = await pool.query(
        'SELECT student_id FROM students WHERE email = $1',
        [application.email]
      );
      if (studentResult.rows.length > 0) {
        application.registration_number = studentResult.rows[0].student_id;
        application.login_info = 'You can now login to the Student Portal using your Registration Number and phone number as password.';
      }
    }
    
    res.json(application);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit new application - creates student account immediately
router.post('/', async (req, res) => {
  const {
    first_name, last_name, email, phone, date_of_birth, gender, national_id,
    address, city, country, program_id, program_name, education_level,
    previous_school, graduation_year, grade_achieved,
    guardian_name, guardian_phone, guardian_relationship
  } = req.body;

  const application_number = generateAppNumber();
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    
    // Generate registration number
    const regNumber = await generateRegNumber();
    
    // Use phone number as default password (clean it up)
    const phonePassword = (phone || '12345678').replace(/[^0-9]/g, '');
    const passwordHash = await bcrypt.hash(phonePassword, 10);
    
    // Create student record first
    const studentResult = await client.query(
      `INSERT INTO students (student_id, first_name, last_name, email, program_id, year, status, password_hash)
       VALUES ($1, $2, $3, $4, $5, 1, 'pending', $6)
       RETURNING id, student_id`,
      [regNumber, first_name, last_name, email, program_id, passwordHash]
    );
    
    // Create application record
    const result = await client.query(
      `INSERT INTO applications (
        application_number, first_name, last_name, email, phone, date_of_birth, gender, national_id,
        address, city, country, program_id, program_name, education_level,
        previous_school, graduation_year, grade_achieved,
        guardian_name, guardian_phone, guardian_relationship
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)
      RETURNING *`,
      [application_number, first_name, last_name, email, phone, date_of_birth, gender, national_id,
       address, city, country, program_id, program_name, education_level,
       previous_school, graduation_year, grade_achieved,
       guardian_name, guardian_phone, guardian_relationship]
    );
    
    await client.query('COMMIT');
    
    // Return application with student credentials
    res.status(201).json({
      ...result.rows[0],
      registration_number: studentResult.rows[0].student_id,
      default_password: phonePassword
    });
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
});

// Update application status (admin)
router.patch('/:id/status', async (req, res) => {
  const { status, notes, reviewed_by } = req.body;
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Get application details
    const appResult = await client.query('SELECT * FROM applications WHERE id = $1', [req.params.id]);
    if (appResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Application not found' });
    }
    
    const application = appResult.rows[0];
    
    // Update application status
    const updateResult = await client.query(
      `UPDATE applications 
       SET status = $1, notes = $2, reviewed_by = $3, reviewed_at = now() 
       WHERE id = $4 RETURNING *`,
      [status, notes, reviewed_by, req.params.id]
    );
    
    let studentAccount = null;
    
    // If approved, activate the student account (already created on submission)
    if (status === 'approved' && application.status !== 'approved') {
      const studentResult = await client.query(
        `UPDATE students SET status = 'active' WHERE email = $1 
         RETURNING id, student_id, first_name, last_name, email`,
        [application.email]
      );
      
      if (studentResult.rows.length > 0) {
        const phonePassword = (application.phone || '12345678').replace(/[^0-9]/g, '');
        studentAccount = {
          ...studentResult.rows[0],
          default_password: phonePassword,
          message: 'Student account activated. Password is the phone number used in application.'
        };
      }
    }
    
    // If rejected, deactivate the student account
    if (status === 'rejected') {
      await client.query(
        `UPDATE students SET status = 'rejected' WHERE email = $1`,
        [application.email]
      );
    }
    
    await client.query('COMMIT');
    
    res.json({
      application: updateResult.rows[0],
      studentAccount
    });
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
});

// Delete application
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM applications WHERE id = $1', [req.params.id]);
    res.json({ message: 'Application deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get application stats
router.get('/stats/summary', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE status = 'pending') as pending,
        COUNT(*) FILTER (WHERE status = 'approved') as approved,
        COUNT(*) FILTER (WHERE status = 'rejected') as rejected,
        COUNT(*) FILTER (WHERE status = 'under_review') as under_review
      FROM applications
    `);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
