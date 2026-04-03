const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../db');
const { authenticateToken, requireAdmin } = require('./auth');

const router = express.Router();

// Get all events (public)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, upcoming = true, category } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM events WHERE published = true';
    let countQuery = 'SELECT COUNT(*) FROM events WHERE published = true';
    const params = [];
    const countParams = [];

    if (upcoming === 'true') {
      query += ' AND event_date >= CURRENT_DATE';
      countQuery += ' AND event_date >= CURRENT_DATE';
    }

    if (category) {
      query += ' AND category = $1';
      countQuery += ' AND category = $1';
      params.push(category);
      countParams.push(category);
    }

    query += ' ORDER BY event_date ASC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(limit, offset);

    const events = await pool.query(query, params);
    const totalCount = await pool.query(countQuery, countParams);

    res.json({
      success: true,
      events: events.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(totalCount.rows[0].count),
        pages: Math.ceil(totalCount.rows[0].count / limit)
      }
    });

  } catch (error) {
    console.error('Fetch events error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get single event (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const event = await pool.query(
      'SELECT * FROM events WHERE id = $1 AND published = true',
      [id]
    );

    if (event.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      event: event.rows[0]
    });

  } catch (error) {
    console.error('Fetch event error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Create event (admin only)
router.post('/', authenticateToken, requireAdmin, [
  body('title').trim().isLength({ min: 5 }).withMessage('Title must be at least 5 characters'),
  body('description').trim().isLength({ min: 20 }).withMessage('Description must be at least 20 characters'),
  body('event_date').isISO8601().withMessage('Valid event date is required'),
  body('location').trim().isLength({ min: 5 }).withMessage('Location must be at least 5 characters'),
  body('category').trim().isLength({ min: 2 }).withMessage('Category is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const {
      title,
      description,
      event_date,
      location,
      category,
      max_attendees,
      registration_deadline,
      contact_info,
      image_url,
      published = false
    } = req.body;

    const newEvent = await pool.query(
      `INSERT INTO events (
        title, description, event_date, location, category,
        max_attendees, registration_deadline, contact_info, image_url, published
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
      [
        title, description, event_date, location, category,
        max_attendees, registration_deadline, contact_info, image_url, published
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      event: newEvent.rows[0]
    });

  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Update event (admin only)
router.put('/:id', authenticateToken, requireAdmin, [
  body('title').optional().trim().isLength({ min: 5 }).withMessage('Title must be at least 5 characters'),
  body('description').optional().trim().isLength({ min: 20 }).withMessage('Description must be at least 20 characters'),
  body('event_date').optional().isISO8601().withMessage('Valid event date is required'),
  body('location').optional().trim().isLength({ min: 5 }).withMessage('Location must be at least 5 characters'),
  body('category').optional().trim().isLength({ min: 2 }).withMessage('Category is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const {
      title,
      description,
      event_date,
      location,
      category,
      max_attendees,
      registration_deadline,
      contact_info,
      image_url,
      published
    } = req.body;

    const updateFields = [];
    const values = [];
    let paramCount = 1;

    if (title !== undefined) {
      updateFields.push(`title = $${paramCount++}`);
      values.push(title);
    }
    if (description !== undefined) {
      updateFields.push(`description = $${paramCount++}`);
      values.push(description);
    }
    if (event_date !== undefined) {
      updateFields.push(`event_date = $${paramCount++}`);
      values.push(event_date);
    }
    if (location !== undefined) {
      updateFields.push(`location = $${paramCount++}`);
      values.push(location);
    }
    if (category !== undefined) {
      updateFields.push(`category = $${paramCount++}`);
      values.push(category);
    }
    if (max_attendees !== undefined) {
      updateFields.push(`max_attendees = $${paramCount++}`);
      values.push(max_attendees);
    }
    if (registration_deadline !== undefined) {
      updateFields.push(`registration_deadline = $${paramCount++}`);
      values.push(registration_deadline);
    }
    if (contact_info !== undefined) {
      updateFields.push(`contact_info = $${paramCount++}`);
      values.push(contact_info);
    }
    if (image_url !== undefined) {
      updateFields.push(`image_url = $${paramCount++}`);
      values.push(image_url);
    }
    if (published !== undefined) {
      updateFields.push(`published = $${paramCount++}`);
      values.push(published);
    }

    updateFields.push(`updated_at = CURRENT_TIMESTAMP`);

    values.push(id);

    const updatedEvent = await pool.query(
      `UPDATE events SET ${updateFields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    if (updatedEvent.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      message: 'Event updated successfully',
      event: updatedEvent.rows[0]
    });

  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Delete event (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedEvent = await pool.query('DELETE FROM events WHERE id = $1 RETURNING *', [id]);

    if (deletedEvent.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      message: 'Event deleted successfully'
    });

  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get event categories (public)
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await pool.query(
      'SELECT category, COUNT(*) as count FROM events WHERE published = true GROUP BY category ORDER BY count DESC'
    );

    res.json({
      success: true,
      categories: categories.rows
    });

  } catch (error) {
    console.error('Fetch event categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;