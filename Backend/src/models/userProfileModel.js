const pool = require("../config/database");

async function createUserProfile(
    user_id,
    first_name,
    last_name,
    birth_date,
    birth_time
) {

    const result = await pool.query(

        `INSERT INTO app.user_profile
        (
            user_id,
            first_name,
            last_name,
            birth_date,
            birth_time
        )

        VALUES
        ($1,$2,$3,$4,$5)

        RETURNING *`,

        [
            user_id,
            first_name,
            last_name,
            birth_date,
            birth_time
        ]

    );

    return result.rows[0];

}

module.exports = { createUserProfile }; 