const pool = require("../config/database");

async function veterinarianHasAppointment(
    veterinarian_id,
    appointment_date,
    appointment_time
) {
    const query = `
        SELECT id
        FROM app.appointments
        WHERE veterinarian_id = $1
        AND appointment_date = $2
        AND appointment_time = $3
        LIMIT 1;
    `;

    const result = await pool.query(query, [
        veterinarian_id,
        appointment_date,
        appointment_time
    ]);

    return result.rows.length > 0;
}

async function createAppointment(
    user_id,
    pet_id,
    reason_id,
    notes,
    appointment_date,
    appointment_time,
    veterinarian_id
) {
    const query = `
        INSERT INTO app.appointments (
           user_id,
                pet_id,
                veterinarian_id,
                reason_id,
                notes,
                appointment_date,
                appointment_time
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *;
    `;

    const values = [
        user_id,
        pet_id,
        reason_id,
        notes,
        appointment_date,
        appointment_time,
        veterinarian_id
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
}

async function getAppointmentsByUserId(user_id) {
    const query = `
        SELECT
            a.id,
            a.user_id,
            a.pet_id,
            a.reason_id,
            a.notes,
            a.appointment_date,
            a.appointment_time,
            a.veterinarian_id,

            p.name AS pet_name,
            ar.name AS reason

        FROM app.appointments a

        INNER JOIN app.pets p
            ON a.pet_id = p.id

        INNER JOIN app.appointment_reasons ar
            ON a.reason_id = ar.id

        WHERE a.user_id = $1

        ORDER BY
            a.appointment_date ASC,
            a.appointment_time ASC;
    `;

    const result = await pool.query(query, [user_id]);

    return result.rows;
}

async function getAppointmentById(id) {
    const query = `
        SELECT
            a.id,
            a.user_id,
            a.pet_id,
            a.reason_id,
            a.notes,
            a.appointment_date,
            a.appointment_time,

            a.veterinarian_id,
            p.name AS pet_name,
            ar.name AS reason

        FROM app.appointments a

        INNER JOIN app.pets p
            ON a.pet_id = p.id

        INNER JOIN app.appointment_reasons ar
            ON a.reason_id = ar.id

        WHERE a.id = $1;
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
}
async function getVeterinarianById(veterinarian_id) {
    const query = `
        SELECT
            u.id,
            u.email,
            up.first_name,
            up.last_name
        FROM app.users u

        INNER JOIN app.user_profile up
            ON u.id = up.user_id

        WHERE u.id = $1;
    `;

    const result = await pool.query(
        query,
        [veterinarian_id]
    );

    return result.rows[0];
}

module.exports = {
    createAppointment,
    getAppointmentsByUserId,
    getAppointmentById,
    veterinarianHasAppointment,
    getVeterinarianById
};