const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'ecole_excellence',
  password: process.env.DB_PASSWORD || '1998',
  port: process.env.DB_PORT || 5432,
});

(async () => {
  try {
    const hash = '$2b$10$bUNJMW6nACSR6IbQKKli1O7at5ai/1xiSgajXpVSAUOkstTDxkw1e';
    await pool.query('UPDATE users SET password = $1 WHERE email = $2', [hash, 'admin@ecoleexcellence.ma']);
    const r = await pool.query('SELECT id, email, role FROM users WHERE email = $1', ['admin@ecoleexcellence.ma']);
    console.log(r.rows);
  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
})();
