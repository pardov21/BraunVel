const pool = require("../config/database");

async function getAllAppointmentReasons() {
    const query = `
        SELECT
            id,
            name
        FROM app.appointment_reasons
        ORDER BY name ASC;
    `;

    const result = await pool.query(query);

    return result.rows;
}

module.exports = {
    getAllAppointmentReasons
};