const pool = require("../config/database");

async function createUserProfile(
    user_id,
    first_name,
    last_name,
    phone
) {

    const result = await pool.query(

        `INSERT INTO app.user_profile
        (
            user_id,
            first_name,
            last_name,
            phone
        )

        VALUES
        ($1,$2,$3,$4)

        RETURNING *`,

        [
            user_id,
            first_name,
            last_name,
            phone
        ]

    );

    return result.rows[0];

}

module.exports = { createUserProfile }; 