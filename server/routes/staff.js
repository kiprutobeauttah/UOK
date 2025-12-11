import { Router } from 'express';
import bcrypt from 'bcryptjs';
import pool from '../db/connection.js';

const router = Router();

// Generate staff ID
const generateStaffId = async () => {
  const result = await pool.query('SELECT COUNT(*) FROM staff');
  const count = parseInt(result.rows[0].count) + 1;
  return `STF${String(count).padStart(3, '0')}`;
};

// Generate email from name
const generateEmail = (firstName, lastName) => {
  const cleanFirst = firstName.toLowerCase().replace(/[^a-z]/g, '');
  const cleanLast = lastName.toLowerCase().replace(/[^a-z]/g, '');
  return `${cleanFirst}.${cleanLast}@uok.ac.ke`;
};

// Get all staff
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.*, 
        (SELECT json_agg(json_build_object('id', u.id, 'code', u.code, 'name', u.name))
         FROM staff_units su JOIN units u ON su.unit_id = u.id WHERE su.staff_id = s.id) as assigned_units
      FROM staff s 
      ORDER BY s.last_name, s.first_name
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get staff by type
router.get('/type/:type', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.*, 
        (SELECT json_agg(json_build_object('id', u.id, 'code', u.code, 'name', u.name))
         FROM staff_units su JOIN units u ON su.unit_id = u.id WHERE su.staff_id = s.id) as assigned_units
      FROM staff s 
      WHERE s.staff_type = $1
      ORDER BY s.last_name, s.first_name
    `, [req.params.type]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single staff member
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.*, 
        (SELECT json_agg(json_build_object('id', u.id, 'code', u.code, 'name', u.name))
         FROM staff_units su JOIN units u ON su.unit_id = u.id WHERE su.staff_id = s.id) as assigned_units
      FROM staff s 
      WHERE s.id = $1
    `, [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Staff not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create staff - auto-generate email and use phone as password
router.post('/', async (req, res) => {
  const { first_name, last_name, department, school, position, staff_type, phone, unit_ids } = req.body;
  
  try {
    // Generate staff ID and email
    const staff_id = await generateStaffId();
    const email = generateEmail(first_name, last_name);
    
    // Use phone number as password (hash it)
    const password_hash = phone ? await bcrypt.hash(phone, 10) : null;
    
    const result = await pool.query(
      `INSERT INTO staff (staff_id, first_name, last_name, email, password_hash, department, school, position, staff_type, phone)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
      [staff_id, first_name, last_name, email, password_hash, department, school, position, staff_type || 'faculty', phone]
    );
    
    const newStaff = result.rows[0];
    
    // Assign units if provided
    if (unit_ids && unit_ids.length > 0) {
      for (const unitId of unit_ids) {
        await pool.query(
          'INSERT INTO staff_units (staff_id, unit_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [newStaff.id, unitId]
        );
      }
    }
    
    res.status(201).json({ 
      ...newStaff, 
      generated_password: phone,
      message: `Staff created. Email: ${email}, Password: ${phone}` 
    });
  } catch (error) {
    if (error.code === '23505') {
      res.status(400).json({ error: 'A staff member with this email already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Update staff
router.put('/:id', async (req, res) => {
  const { first_name, last_name, department, school, position, staff_type, phone, status, unit_ids } = req.body;
  
  try {
    // If phone changed, update password
    let updateQuery = `UPDATE staff SET first_name=$1, last_name=$2, department=$3, school=$4, 
       position=$5, staff_type=$6, phone=$7, status=$8, updated_at=now() WHERE id=$9 RETURNING *`;
    let params = [first_name, last_name, department, school, position, staff_type, phone, status, req.params.id];
    
    const result = await pool.query(updateQuery, params);
    
    // Update unit assignments
    if (unit_ids !== undefined) {
      // Remove existing assignments
      await pool.query('DELETE FROM staff_units WHERE staff_id = $1', [req.params.id]);
      
      // Add new assignments
      if (unit_ids && unit_ids.length > 0) {
        for (const unitId of unit_ids) {
          await pool.query(
            'INSERT INTO staff_units (staff_id, unit_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [req.params.id, unitId]
          );
        }
      }
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reset password to phone number
router.post('/:id/reset-password', async (req, res) => {
  try {
    const staff = await pool.query('SELECT phone FROM staff WHERE id = $1', [req.params.id]);
    if (staff.rows.length === 0) {
      return res.status(404).json({ error: 'Staff not found' });
    }
    
    const phone = staff.rows[0].phone;
    if (!phone) {
      return res.status(400).json({ error: 'No phone number on record' });
    }
    
    const password_hash = await bcrypt.hash(phone, 10);
    await pool.query('UPDATE staff SET password_hash = $1 WHERE id = $2', [password_hash, req.params.id]);
    
    res.json({ message: 'Password reset to phone number', password: phone });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get staff's assigned units
router.get('/:id/units', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT u.* FROM staff_units su
      JOIN units u ON su.unit_id = u.id
      WHERE su.staff_id = $1
    `, [req.params.id]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete staff
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM staff WHERE id = $1', [req.params.id]);
    res.json({ message: 'Staff deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
