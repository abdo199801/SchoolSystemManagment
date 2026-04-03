const { Pool } = require('pg');
const nodemailer = require('nodemailer');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'ecole_excellence',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

pool.on('connect', () => {
  console.log('Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err.message);
  console.log('⚠️  Database connection error - server will continue');
});

// Auto-init schema if missing
const fs = require('fs');
const path = require('path');

async function initializeDatabase() {
  try {
    const { rows } = await pool.query("SELECT to_regclass('public.users') AS exists");
    if (rows[0].exists === null) {
      console.log('Users table missing, initializing database schema...');
      const schemaSql = fs.readFileSync(path.join(__dirname, 'database', 'schema.sql'), 'utf-8');
      await pool.query(schemaSql);
      console.log('Database schema initialized.');
    } else {
      console.log('Database schema already exists.');
    }
  } catch (error) {
    console.error('Error initializing database schema:', error.message);
    console.log('⚠️  Database initialization failed - server will continue without database');
  }
}

initializeDatabase().catch((err) => console.error('Initialization script failed:', err));

const emailTransporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

module.exports = {
  pool,
  emailTransporter,
};
