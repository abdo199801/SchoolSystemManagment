const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5175',
      'http://localhost:5176',
      'http://localhost:5177',
      'http://127.0.0.1:5173',
      'http://127.0.0.1:5174',
      process.env.FRONTEND_URL
    ];
    
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all origins in development
    }
  },
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Mock authentication middleware
const mockAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token || !token.includes('mock_token_for_testing')) {
    return res.status(401).json({
      success: false,
      message: 'Access token required'
    });
  }
  
  req.user = { id: 1, email: 'admin@ecoleexcellence.ma', role: 'admin' };
  next();
};

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Mock login endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (email === 'admin@ecoleexcellence.ma' && password === 'admin123') {
    // Mock JWT token
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBlY29sZWV4Y2VsbGVuY2UubWEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3NzUyNDE5MjYsImV4cCI6MTc3NTg0NjcyNn0.mock_token_for_testing';
    
    res.json({
      success: true,
      message: 'Login successful',
      token: token,
      user: {
        id: 1,
        name: 'Admin',
        email: 'admin@ecoleexcellence.ma',
        role: 'admin',
        is_active: true
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

// Mock admin stats for testing
app.get('/api/admin/stats', mockAuth, (req, res) => {
  res.json({
    success: true,
    stats: {
      users: 1,
      admissions: 0,
      contacts: 0,
      newsletter: 0,
      blog: 0,
      events: 0,
      testimonials: 0
    }
  });
});

// Mock other admin endpoints
app.get('/api/admin/contacts', mockAuth, (req, res) => {
  res.json({ success: true, contacts: [] });
});

app.get('/api/admin/admissions', mockAuth, (req, res) => {
  res.json({ success: true, admissions: [] });
});

app.get('/api/admin/users', mockAuth, (req, res) => {
  res.json({ success: true, users: [] });
});

// Mock testimonials
app.get('/api/testimonials', (req, res) => {
  res.json({
    success: true,
    testimonials: [],
    pagination: { page: 1, limit: 10, total: 0, pages: 0 }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});