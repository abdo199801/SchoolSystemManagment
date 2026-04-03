const express = require('express');
const { pool } = require('../db');
const { authenticateToken, requireAdmin } = require('./auth');

const router = express.Router();

// Admin dashboard stats (counts of records)
router.get('/stats', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [usersCount, admissionsCount, contactsCount, newsletterCount, blogCount, eventsCount, testimonialsCount] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM users'),
      pool.query('SELECT COUNT(*) FROM admissions'),
      pool.query('SELECT COUNT(*) FROM contacts'),
      pool.query('SELECT COUNT(*) FROM newsletter_subscriptions'),
      pool.query('SELECT COUNT(*) FROM blog_posts'),
      pool.query('SELECT COUNT(*) FROM events'),
      pool.query('SELECT COUNT(*) FROM testimonials')
    ]);

    res.json({
      success: true,
      stats: {
        users: Number(usersCount.rows[0].count),
        admissions: Number(admissionsCount.rows[0].count),
        contacts: Number(contactsCount.rows[0].count),
        newsletter: Number(newsletterCount.rows[0].count),
        blog: Number(blogCount.rows[0].count),
        events: Number(eventsCount.rows[0].count),
        testimonials: Number(testimonialsCount.rows[0].count)
      }
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Unable to fetch admin stats'
    });
  }
});

// Get recent submissions (limited)
router.get('/contacts', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const contacts = await pool.query('SELECT id, name, email, subject, message, created_at FROM contacts ORDER BY created_at DESC LIMIT 10');
    res.json({ success: true, contacts: contacts.rows });
  } catch (error) {
    console.error('Admin contacts error:', error);
    res.status(500).json({ success: false, message: 'Unable to fetch contacts' });
  }
});

router.get('/admissions', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const admissions = await pool.query('SELECT id, parent_name, child_name, email, phone, grade, status, submitted_at FROM admissions ORDER BY submitted_at DESC LIMIT 10');
    res.json({ success: true, admissions: admissions.rows });
  } catch (error) {
    console.error('Admin admissions error:', error);
    res.status(500).json({ success: false, message: 'Unable to fetch admissions' });
  }
});

// User management (admin only)
router.get('/users', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const users = await pool.query('SELECT id, name, email, role, is_active, created_at FROM users ORDER BY created_at DESC');
    res.json({ success: true, users: users.rows });
  } catch (error) {
    console.error('Admin users error:', error);
    res.status(500).json({ success: false, message: 'Unable to fetch users' });
  }
});

router.put('/users/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { role, is_active } = req.body;

    const updateFields = [];
    const values = [];
    let idx = 1;

    if (role !== undefined) {
      updateFields.push(`role = $${idx++}`);
      values.push(role);
    }
    if (is_active !== undefined) {
      updateFields.push(`is_active = $${idx++}`);
      values.push(is_active);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    values.push(id);
    const updatedUser = await pool.query(
      `UPDATE users SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${idx} RETURNING id, name, email, role, is_active, created_at`,
      values
    );

    if (updatedUser.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, message: 'User updated successfully', user: updatedUser.rows[0] });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ success: false, message: 'Unable to update user' });
  }
});

router.delete('/users/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);

    if (deletedUser.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ success: false, message: 'Unable to delete user' });
  }
});

module.exports = router;
