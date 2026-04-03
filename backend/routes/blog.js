const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../db');
const { authenticateToken, requireAdmin } = require('./auth');

const router = express.Router();

// Get all blog posts (public)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, category, published = true } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM blog_posts WHERE published = $1';
    let countQuery = 'SELECT COUNT(*) FROM blog_posts WHERE published = $1';
    const params = [published];
    const countParams = [published];

    if (category) {
      query += ' AND category = $2';
      countQuery += ' AND category = $2';
      params.push(category);
      countParams.push(category);
    }

    query += ' ORDER BY created_at DESC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(limit, offset);

    const posts = await pool.query(query, params);
    const totalCount = await pool.query(countQuery, countParams);

    res.json({
      success: true,
      posts: posts.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(totalCount.rows[0].count),
        pages: Math.ceil(totalCount.rows[0].count / limit)
      }
    });

  } catch (error) {
    console.error('Fetch blog posts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get single blog post (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const post = await pool.query(
      'SELECT * FROM blog_posts WHERE id = $1 AND published = true',
      [id]
    );

    if (post.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    res.json({
      success: true,
      post: post.rows[0]
    });

  } catch (error) {
    console.error('Fetch blog post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Create blog post (admin only)
router.post('/', authenticateToken, requireAdmin, [
  body('title').trim().isLength({ min: 5 }).withMessage('Title must be at least 5 characters'),
  body('content').trim().isLength({ min: 50 }).withMessage('Content must be at least 50 characters'),
  body('excerpt').trim().isLength({ min: 10, max: 300 }).withMessage('Excerpt must be 10-300 characters'),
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

    const { title, content, excerpt, category, tags, featured_image, published = false } = req.body;

    const newPost = await pool.query(
      'INSERT INTO blog_posts (title, content, excerpt, category, tags, featured_image, published, author_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [title, content, excerpt, category, tags || [], featured_image, published, req.user.id]
    );

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      post: newPost.rows[0]
    });

  } catch (error) {
    console.error('Create blog post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Update blog post (admin only)
router.put('/:id', authenticateToken, requireAdmin, [
  body('title').optional().trim().isLength({ min: 5 }).withMessage('Title must be at least 5 characters'),
  body('content').optional().trim().isLength({ min: 50 }).withMessage('Content must be at least 50 characters'),
  body('excerpt').optional().trim().isLength({ min: 10, max: 300 }).withMessage('Excerpt must be 10-300 characters'),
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
    const { title, content, excerpt, category, tags, featured_image, published } = req.body;

    const updateFields = [];
    const values = [];
    let paramCount = 1;

    if (title !== undefined) {
      updateFields.push(`title = $${paramCount++}`);
      values.push(title);
    }
    if (content !== undefined) {
      updateFields.push(`content = $${paramCount++}`);
      values.push(content);
    }
    if (excerpt !== undefined) {
      updateFields.push(`excerpt = $${paramCount++}`);
      values.push(excerpt);
    }
    if (category !== undefined) {
      updateFields.push(`category = $${paramCount++}`);
      values.push(category);
    }
    if (tags !== undefined) {
      updateFields.push(`tags = $${paramCount++}`);
      values.push(tags);
    }
    if (featured_image !== undefined) {
      updateFields.push(`featured_image = $${paramCount++}`);
      values.push(featured_image);
    }
    if (published !== undefined) {
      updateFields.push(`published = $${paramCount++}`);
      values.push(published);
    }

    updateFields.push(`updated_at = CURRENT_TIMESTAMP`);

    values.push(id);

    const updatedPost = await pool.query(
      `UPDATE blog_posts SET ${updateFields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    if (updatedPost.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    res.json({
      success: true,
      message: 'Blog post updated successfully',
      post: updatedPost.rows[0]
    });

  } catch (error) {
    console.error('Update blog post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Delete blog post (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedPost = await pool.query('DELETE FROM blog_posts WHERE id = $1 RETURNING *', [id]);

    if (deletedPost.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    res.json({
      success: true,
      message: 'Blog post deleted successfully'
    });

  } catch (error) {
    console.error('Delete blog post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get blog categories (public)
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await pool.query(
      'SELECT category, COUNT(*) as count FROM blog_posts WHERE published = true GROUP BY category ORDER BY count DESC'
    );

    res.json({
      success: true,
      categories: categories.rows
    });

  } catch (error) {
    console.error('Fetch blog categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;