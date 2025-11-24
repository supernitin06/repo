const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'user',
    password: 'postgres',
    port: 5432,
});

// Test connection on startup
pool.query('SELECT NOW()')
  .then(() => console.log("✅ Connected to PostgreSQL successfully"))
  .catch(err => console.error("❌ Connection error:", err));

module.exports = pool;