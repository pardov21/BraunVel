const pool = require("../config/database");

async function createPet(
    user_id,
    species_id,
    breed_id,
    name,
    sex,
    birth_date,
    weight,
    color,
    is_neutered,
    microchip_number,
    notes
) {
    const query = `
        INSERT INTO app.pets (
            user_id,
            species_id,
            breed_id,
            name,
            sex,
            birth_date,
            weight,
            color,
            is_neutered,
            microchip_number,
            notes
        )
        VALUES (
            $1, $2, $3, $4, $5,
            $6, $7, $8, $9, $10, $11
        )
        RETURNING *;
    `;

    const values = [
        user_id,
        species_id,
        breed_id,
        name,
        sex,
        birth_date,
        weight,
        color,
        is_neutered,
        microchip_number,
        notes
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
}

async function getPetsByUserId(user_id) {
    const query = `
        SELECT
            p.id,
            p.user_id,
            p.name,
            p.sex,
            p.birth_date,
            p.weight,
            p.color,
            p.is_neutered,
            p.microchip_number,
            p.notes,
            p.is_active,
            s.id AS species_id,
            s.name AS species,
            b.id AS breed_id,
            p.veterinarian_id,
            b.name AS breed
        FROM app.pets p
        INNER JOIN app.species s
            ON p.species_id = s.id
        LEFT JOIN app.breeds b
            ON p.breed_id = b.id
        WHERE p.user_id = $1
        AND p.is_active = TRUE
        ORDER BY p.id ASC;
    `;

    const result = await pool.query(query, [user_id]);

    return result.rows;
}

module.exports = {
    createPet,
    getPetsByUserId
};