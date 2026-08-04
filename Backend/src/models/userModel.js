const pool = require("../config/database");

async function createUser(role_id, email, password) {
    const result = await pool.query(
        `INSERT INTO app.users (role_id, email, password)
         VALUES ($1,$2,$3)
         RETURNING *`,
        [role_id, email, password]
    );

    return result.rows[0];
}

async function getAllUsers() {
    const result = await pool.query(
        `SELECT
            id,
            role_id,
            email,
            is_active,
            created_at,
            updated_at
         FROM app.users
         ORDER BY id ASC`
    );

    return result.rows;
}

async function getUserById(id) {
    const result = await pool.query(
        `SELECT
            id,
            role_id,
            email,
            is_active,
            created_at,
            updated_at
         FROM app.users
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
}
async function getUserByEmail(email) {
    const result = await pool.query(
        `SELECT
            id,
            role_id,
            email,
            password,
            is_active,
            created_at,
            updated_at
         FROM app.users
         WHERE email = $1`,
        [email]
    );

    return result.rows[0];
}

module.exports = { createUser, getAllUsers, getUserById, getUserByEmail };