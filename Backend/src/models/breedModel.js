const pool = require("../config/database");

async function getBreedsBySpeciesId(species_id) {
    const query = `
        SELECT
            id,
            species_id,
            name
        FROM app.breeds
        WHERE species_id = $1
        ORDER BY name ASC;
    `;

    const result = await pool.query(
        query,
        [species_id]
    );

    return result.rows;
}

module.exports = {
    getBreedsBySpeciesId
};