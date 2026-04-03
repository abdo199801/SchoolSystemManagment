const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool, emailTransporter } = require('../db');
const { authenticateToken, requireAdmin } = require('./auth');

const router = express.Router();

// Mock storage for testing
let mockAdmissions = [];
let mockAdmissionId = 1;

// Submit admission application
router.post('/', [
  body('parentName').trim().isLength({ min: 2 }).withMessage('Parent name must be at least 2 characters'),
  body('childName').trim().isLength({ min: 2 }).withMessage('Child name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('phone').isLength({ min: 8 }).withMessage('Phone number must be at least 8 characters'),
  body('grade').notEmpty().withMessage('Grade is required')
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

    const { parentName, childName, email, phone, grade, message } = req.body;

    // Mock storage for testing
    const newAdmission = {
      id: mockAdmissionId++,
      parent_name: parentName,
      child_name: childName,
      email,
      phone,
      grade,
      message,
      status: 'pending',
      submitted_at: new Date().toISOString()
    };

    mockAdmissions.push(newAdmission);

    res.status(201).json({
      success: true,
      message: 'Admission application submitted successfully (mock mode)',
      admission: {
        id: newAdmission.id,
        parentName,
        childName,
        email,
        grade,
        submittedAt: newAdmission.submitted_at
      }
    });

  } catch (error) {
    console.error('Admission submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during admission submission'
    });
  }
});

// Get all admissions (admin only)
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    // Return mock data
    const filteredAdmissions = status
      ? mockAdmissions.filter(a => a.status === status)
      : mockAdmissions;

    const paginatedAdmissions = filteredAdmissions.slice(offset, offset + limit);

    res.json({
      success: true,
      admissions: paginatedAdmissions,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: filteredAdmissions.length,
        pages: Math.ceil(filteredAdmissions.length / limit)
      }
    });

  } catch (error) {
    console.error('Fetch admissions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Update admission status (admin only)
router.put('/:id/status', authenticateToken, requireAdmin, [
  body('status').isIn(['pending', 'approved', 'rejected']).withMessage('Invalid status')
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
    const { status } = req.body;

    // Find and update admission
    const admission = mockAdmissions.find(a => a.id === parseInt(id));

    if (!admission) {
      return res.status(404).json({
        success: false,
        message: 'Admission not found'
      });
    }

    admission.status = status;
    admission.updated_at = new Date().toISOString();

    res.json({
      success: true,
      message: `Admission status updated to ${status}`,
      admission
    });

  } catch (error) {
    console.error('Update admission status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Delete admission (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const index = mockAdmissions.findIndex(a => a.id === parseInt(id));

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Admission not found'
      });
    }

    const deletedAdmission = mockAdmissions.splice(index, 1);

    res.json({
      success: true,
      message: 'Admission deleted successfully',
      admission: deletedAdmission[0]
    });

  } catch (error) {
    console.error('Delete admission error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;