const pool = require('./db');   // fix path

const createRegisterTable = async () => {
    const queryText = `
    CREATE TABLE IF NOT EXISTS register_table (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    `;
    try {
        await pool.query(queryText);
        console.log("✅ 'register_table' table is ready");
    } catch (err) {
        console.error("❌ Error creating 'register_table':", err);
    }
};

module.exports = createRegisterTable;
