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
    const query = `
        SELECT
            u.id,
            u.role_id,
            u.email,
            u.password,
            u.is_active,
            up.first_name,
            up.last_name,
            up.phone
        FROM app.users u
        LEFT JOIN app.user_profile up
            ON u.id = up.user_id
        WHERE u.email = $1;
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
}

module.exports = { createUser, getAllUsers, getUserById, getUserByEmail };