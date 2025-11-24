const pool = require('../postgres/db');

const createUser = async (req, res) => {
    const { name, email, password } = req.body;

    const checkQuery = "SELECT * FROM register_table WHERE email = $1";
    const checkValues = [email];

    try {
        const result = await pool.query(checkQuery, checkValues);

        if (result.rows.length > 0) {
            return res.status(400).json({ error: "User already exists" });
        }

        const insertQuery =
            "INSERT INTO register_table (name, email, password) VALUES ($1, $2, $3) RETURNING *";
        const insertValues = [name, email, password];

        const insertResult = await pool.query(insertQuery, insertValues);

        return res.status(201).json({ user: insertResult.rows[0] });

    } catch (err) {
        console.error("❌ Error creating user:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = createUser;
