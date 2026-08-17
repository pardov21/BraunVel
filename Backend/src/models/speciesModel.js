const pool = require("../config/database");

async function getAllSpecies() {
    const query = `
        SELECT
            id,
            name
        FROM app.species
        ORDER BY name ASC;
    `;

    const result = await pool.query(query);

    return result.rows;
}

module.exports = {
    getAllSpecies
};