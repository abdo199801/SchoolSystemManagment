const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool, emailTransporter } = require('../db');
const { authenticateToken, requireAdmin } = require('./auth');

const router = express.Router();

// Subscribe to newsletter
router.post('/subscribe', [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email')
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

    const { email, name } = req.body;

    // Try database first, fallback to mock
    try {
      // Check if email already exists
      const existingSubscriber = await pool.query(
        'SELECT * FROM newsletter WHERE email = $1',
        [email]
      );

      if (existingSubscriber.rows.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Email already subscribed to newsletter'
        });
      }

      // Add subscriber
      const newSubscriber = await pool.query(
        'INSERT INTO newsletter (email, name) VALUES ($1, $2) RETURNING *',
        [email, name || null]
      );

      // Send welcome email
      try {
        await emailTransporter.sendMail({
          from: process.env.SMTP_USER,
          to: email,
          subject: 'Bienvenue à la newsletter d\'École Excellence',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #2563eb;">Bienvenue à notre newsletter !</h2>
              <p>${name ? `Cher(e) ${name},` : 'Bonjour,'}</p>
              <p>Merci de vous être inscrit(e) à notre newsletter ! Vous recevrez désormais nos dernières actualités, événements et informations importantes sur l'École Excellence.</p>
              <p>Restez connecté(e) avec notre communauté éducative.</p>
              <p>Cordialement,<br>L'équipe d'École Excellence</p>
              <hr style="margin: 30px 0;">
              <p style="font-size: 12px; color: #666;">
                Vous recevez cet email car vous vous êtes inscrit(e) à notre newsletter.<br>
                Si vous ne souhaitez plus recevoir nos communications, vous pouvez vous désabonner à tout moment.
              </p>
            </div>
          `
        });
      } catch (emailError) {
        console.error('Welcome email error:', emailError);
      }

      res.status(201).json({
        success: true,
        message: 'Successfully subscribed to newsletter',
        subscriber: {
          id: newSubscriber.rows[0].id,
          email,
          name,
          subscribedAt: newSubscriber.rows[0].subscribed_at
        }
      });

    } catch (dbError) {
      console.log('Database not available, using mock storage for testing');

      // Mock storage for testing
      const newSubscriber = {
        id: Date.now(),
        email,
        name,
        subscribed_at: new Date().toISOString()
      };

      res.status(201).json({
        success: true,
        message: 'Successfully subscribed to newsletter (mock mode)',
        subscriber: newSubscriber
      });
    }

  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during subscription'
    });
  }
});

// Unsubscribe from newsletter
router.post('/unsubscribe', [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email')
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

    const { email } = req.body;

    const deletedSubscriber = await pool.query(
      'DELETE FROM newsletter WHERE email = $1 RETURNING *',
      [email]
    );

    if (deletedSubscriber.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Email not found in newsletter subscribers'
      });
    }

    res.json({
      success: true,
      message: 'Successfully unsubscribed from newsletter'
    });

  } catch (error) {
    console.error('Newsletter unsubscribe error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during unsubscription'
    });
  }
});

// Get all subscribers (admin only)
router.get('/subscribers', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const subscribers = await pool.query(
      'SELECT * FROM newsletter ORDER BY subscribed_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );

    const totalCount = await pool.query('SELECT COUNT(*) FROM newsletter');

    res.json({
      success: true,
      subscribers: subscribers.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(totalCount.rows[0].count),
        pages: Math.ceil(totalCount.rows[0].count / limit)
      }
    });

  } catch (error) {
    console.error('Fetch subscribers error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Send newsletter (admin only)
router.post('/send', authenticateToken, requireAdmin, [
  body('subject').trim().isLength({ min: 5 }).withMessage('Subject must be at least 5 characters'),
  body('content').trim().isLength({ min: 50 }).withMessage('Content must be at least 50 characters')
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

    const { subject, content } = req.body;

    // Get all active subscribers
    const subscribers = await pool.query('SELECT email, name FROM newsletter');

    if (subscribers.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No subscribers to send newsletter to'
      });
    }

    const emailPromises = subscribers.rows.map(async (subscriber) => {
      try {
        await emailTransporter.sendMail({
          from: process.env.SMTP_USER,
          to: subscriber.email,
          subject: subject,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #2563eb;">${subject}</h2>
              <p>${subscriber.name ? `Cher(e) ${subscriber.name},` : 'Bonjour,'}</p>
              <div style="line-height: 1.6;">
                ${content.replace(/\n/g, '<br>')}
              </div>
              <hr style="margin: 30px 0;">
              <p style="font-size: 12px; color: #666;">
                Vous recevez cet email car vous êtes inscrit(e) à notre newsletter.<br>
                <a href="${process.env.FRONTEND_URL}/newsletter/unsubscribe?email=${subscriber.email}">Se désabonner</a>
              </p>
              <p>Cordialement,<br>L'équipe d'École Excellence</p>
            </div>
          `
        });
        return { email: subscriber.email, success: true };
      } catch (error) {
        console.error(`Failed to send newsletter to ${subscriber.email}:`, error);
        return { email: subscriber.email, success: false, error: error.message };
      }
    });

    const results = await Promise.all(emailPromises);
    const successCount = results.filter(r => r.success).length;
    const failureCount = results.filter(r => !r.success).length;

    // Log the newsletter send
    await pool.query(
      'INSERT INTO newsletter_sends (subject, content, sent_to_count, sent_at) VALUES ($1, $2, $3, CURRENT_TIMESTAMP)',
      [subject, content, successCount]
    );

    res.json({
      success: true,
      message: `Newsletter sent to ${successCount} subscribers${failureCount > 0 ? ` (${failureCount} failed)` : ''}`,
      results: {
        total: subscribers.rows.length,
        successful: successCount,
        failed: failureCount
      }
    });

  } catch (error) {
    console.error('Send newsletter error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during newsletter send'
    });
  }
});

// Get newsletter send history (admin only)
router.get('/history', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const history = await pool.query(
      'SELECT * FROM newsletter_sends ORDER BY sent_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );

    const totalCount = await pool.query('SELECT COUNT(*) FROM newsletter_sends');

    res.json({
      success: true,
      history: history.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(totalCount.rows[0].count),
        pages: Math.ceil(totalCount.rows[0].count / limit)
      }
    });

  } catch (error) {
    console.error('Fetch newsletter history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Delete subscriber (admin only)
router.delete('/subscribers/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedSubscriber = await pool.query('DELETE FROM newsletter WHERE id = $1 RETURNING *', [id]);

    if (deletedSubscriber.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Subscriber not found'
      });
    }

    res.json({
      success: true,
      message: 'Subscriber deleted successfully'
    });

  } catch (error) {
    console.error('Delete subscriber error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;