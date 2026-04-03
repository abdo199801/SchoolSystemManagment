const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../db');
const { authenticateToken, requireAdmin } = require('./auth');

const router = express.Router();

// Get all testimonials (public)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, approved = true } = req.query;
    const offset = (page - 1) * limit;

    const testimonials = await pool.query(
      'SELECT * FROM testimonials WHERE approved = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [approved, limit, offset]
    );

    const totalCount = await pool.query(
      'SELECT COUNT(*) FROM testimonials WHERE approved = $1',
      [approved]
    );

    res.json({
      success: true,
      testimonials: testimonials.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(totalCount.rows[0].count),
        pages: Math.ceil(totalCount.rows[0].count / limit)
      }
    });

  } catch (error) {
    console.error('Fetch testimonials error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get single testimonial (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const testimonial = await pool.query(
      'SELECT * FROM testimonials WHERE id = $1 AND approved = true',
      [id]
    );

    if (testimonial.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found'
      });
    }

    res.json({
      success: true,
      testimonial: testimonial.rows[0]
    });

  } catch (error) {
    console.error('Fetch testimonial error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Submit testimonial (public)
router.post('/', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('content').trim().isLength({ min: 20, max: 1000 }).withMessage('Testimonial must be 20-1000 characters'),
  body('rating').optional().isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')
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

    const { name, content, rating = 5, role = 'Parent', image_url } = req.body;

    const newTestimonial = await pool.query(
      'INSERT INTO testimonials (name, content, rating, role, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, content, rating, role, image_url]
    );

    res.status(201).json({
      success: true,
      message: 'Testimonial submitted successfully. It will be reviewed before publication.',
      testimonial: {
        id: newTestimonial.rows[0].id,
        name,
        content,
        rating,
        role,
        createdAt: newTestimonial.rows[0].created_at
      }
    });

  } catch (error) {
    console.error('Submit testimonial error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during submission'
    });
  }
});

// Approve/reject testimonial (admin only)
router.put('/:id/approval', authenticateToken, requireAdmin, [
  body('approved').isBoolean().withMessage('Approved status must be boolean')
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
    const { approved } = req.body;

    const updatedTestimonial = await pool.query(
      'UPDATE testimonials SET approved = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [approved, id]
    );

    if (updatedTestimonial.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found'
      });
    }

    res.json({
      success: true,
      message: `Testimonial ${approved ? 'approved' : 'rejected'} successfully`,
      testimonial: updatedTestimonial.rows[0]
    });

  } catch (error) {
    console.error('Update testimonial approval error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Update testimonial (admin only)
router.put('/:id', authenticateToken, requireAdmin, [
  body('name').optional().trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('content').optional().trim().isLength({ min: 20, max: 1000 }).withMessage('Testimonial must be 20-1000 characters'),
  body('rating').optional().isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')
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
    const { name, content, rating, role, image_url, approved } = req.body;

    const updateFields = [];
    const values = [];
    let paramCount = 1;

    if (name !== undefined) {
      updateFields.push(`name = $${paramCount++}`);
      values.push(name);
    }
    if (content !== undefined) {
      updateFields.push(`content = $${paramCount++}`);
      values.push(content);
    }
    if (rating !== undefined) {
      updateFields.push(`rating = $${paramCount++}`);
      values.push(rating);
    }
    if (role !== undefined) {
      updateFields.push(`role = $${paramCount++}`);
      values.push(role);
    }
    if (image_url !== undefined) {
      updateFields.push(`image_url = $${paramCount++}`);
      values.push(image_url);
    }
    if (approved !== undefined) {
      updateFields.push(`approved = $${paramCount++}`);
      values.push(approved);
    }

    updateFields.push(`updated_at = CURRENT_TIMESTAMP`);

    values.push(id);

    const updatedTestimonial = await pool.query(
      `UPDATE testimonials SET ${updateFields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    if (updatedTestimonial.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found'
      });
    }

    res.json({
      success: true,
      message: 'Testimonial updated successfully',
      testimonial: updatedTestimonial.rows[0]
    });

  } catch (error) {
    console.error('Update testimonial error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Delete testimonial (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTestimonial = await pool.query('DELETE FROM testimonials WHERE id = $1 RETURNING *', [id]);

    if (deletedTestimonial.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found'
      });
    }

    res.json({
      success: true,
      message: 'Testimonial deleted successfully'
    });

  } catch (error) {
    console.error('Delete testimonial error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get pending testimonials (admin only)
router.get('/admin/pending', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const testimonials = await pool.query(
      'SELECT * FROM testimonials WHERE approved = false ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );

    const totalCount = await pool.query('SELECT COUNT(*) FROM testimonials WHERE approved = false');

    res.json({
      success: true,
      testimonials: testimonials.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(totalCount.rows[0].count),
        pages: Math.ceil(totalCount.rows[0].count / limit)
      }
    });

  } catch (error) {
    console.error('Fetch pending testimonials error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;