const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool, emailTransporter } = require('../db');
const { authenticateToken, requireAdmin } = require('./auth');

const router = express.Router();

// In-memory storage for testing (when database is not available)
let mockContacts = [];
let mockIdCounter = 1;

// Submit contact form
router.post('/', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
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

    const { name, email, subject, message } = req.body;

    // Try database first, fallback to mock
    try {
      // Insert contact message
      const newContact = await pool.query(
        'INSERT INTO contacts (name, email, subject, message) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, email, subject, message]
      );

      // Send confirmation email to sender
      try {
        await emailTransporter.sendMail({
          from: process.env.SMTP_USER,
          to: email,
          subject: 'Confirmation de votre message - École Excellence',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #2563eb;">Confirmation de votre message</h2>
              <p>Cher(e) ${name},</p>
              <p>Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.</p>
              <p>Voici une copie de votre message :</p>
              <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Sujet :</strong> ${subject || 'Sans sujet'}</p>
                <p><strong>Message :</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
              </div>
              <p>Cordialement,<br>L'équipe d'École Excellence</p>
            </div>
          `
        });
      } catch (emailError) {
        console.error('Confirmation email error:', emailError);
      }

      res.status(201).json({
        success: true,
        message: 'Message sent successfully',
        contact: {
          id: newContact.rows[0].id,
          name,
          email,
          subject,
          createdAt: newContact.rows[0].created_at
        }
      });

    } catch (dbError) {
      console.log('Database not available, using mock storage for testing');

      // Mock storage for testing
      const newContact = {
        id: mockIdCounter++,
        name,
        email,
        subject,
        message,
        is_read: false,
        replied: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      mockContacts.push(newContact);

      res.status(201).json({
        success: true,
        message: 'Message sent successfully (mock mode)',
        contact: {
          id: newContact.id,
          name,
          email,
          subject,
          createdAt: newContact.created_at
        }
      });
    }

  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during message submission'
    });
  }
});

// Get all contacts (admin only)
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { isRead, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM contacts ORDER BY created_at DESC';
    let countQuery = 'SELECT COUNT(*) FROM contacts';
    const params = [];
    const countParams = [];

    if (isRead !== undefined) {
      const readStatus = isRead === 'true';
      query = 'SELECT * FROM contacts WHERE is_read = $1 ORDER BY created_at DESC';
      countQuery = 'SELECT COUNT(*) FROM contacts WHERE is_read = $1';
      params.push(readStatus);
      countParams.push(readStatus);
    }

    query += ` LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const contacts = await pool.query(query, params);
    const totalCount = await pool.query(countQuery, countParams);

    res.json({
      success: true,
      contacts: contacts.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(totalCount.rows[0].count),
        pages: Math.ceil(totalCount.rows[0].count / limit)
      }
    });

  } catch (error) {
    console.error('Fetch contacts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Mark contact as read/unread (admin only)
router.put('/:id/read', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { isRead } = req.body;

    const updatedContact = await pool.query(
      'UPDATE contacts SET is_read = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [isRead, id]
    );

    if (updatedContact.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.json({
      success: true,
      message: `Contact marked as ${isRead ? 'read' : 'unread'}`,
      contact: updatedContact.rows[0]
    });

  } catch (error) {
    console.error('Update contact read status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Reply to contact (admin only)
router.post('/:id/reply', authenticateToken, requireAdmin, [
  body('replyMessage').trim().isLength({ min: 10 }).withMessage('Reply message must be at least 10 characters')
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
    const { replyMessage } = req.body;

    // Get contact details
    const contact = await pool.query('SELECT * FROM contacts WHERE id = $1', [id]);
    if (contact.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    const contactData = contact.rows[0];

    // Send reply email
    try {
      await emailTransporter.sendMail({
        from: process.env.SMTP_USER,
        to: contactData.email,
        subject: `Re: ${contactData.subject || 'Votre message à École Excellence'}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">Réponse de l'École Excellence</h2>
            <p>Cher(e) ${contactData.name},</p>
            <p>Voici notre réponse à votre message :</p>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p>${replyMessage.replace(/\n/g, '<br>')}</p>
            </div>
            <p>Pour votre message original :</p>
            <div style="background: #f1f5f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Sujet :</strong> ${contactData.subject || 'Sans sujet'}</p>
              <p><strong>Votre message :</strong></p>
              <p>${contactData.message.replace(/\n/g, '<br>')}</p>
            </div>
            <p>Cordialement,<br>L'équipe d'École Excellence</p>
          </div>
        `
      });

      // Mark as replied
      await pool.query(
        'UPDATE contacts SET replied = true, updated_at = CURRENT_TIMESTAMP WHERE id = $1',
        [id]
      );

      res.json({
        success: true,
        message: 'Reply sent successfully'
      });

    } catch (emailError) {
      console.error('Reply email error:', emailError);
      res.status(500).json({
        success: false,
        message: 'Failed to send reply email'
      });
    }

  } catch (error) {
    console.error('Reply to contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Delete contact (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedContact = await pool.query('DELETE FROM contacts WHERE id = $1 RETURNING *', [id]);

    if (deletedContact.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact deleted successfully'
    });

  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;