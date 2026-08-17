const petModel = require("../models/petModel");

async function createPet(req, res) {
    try {
        const {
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
        } = req.body;

        const pet = await petModel.createPet(
            user_id,
            species_id,
            breed_id || null,
            name,
            sex,
            birth_date || null,
            weight || null,
            color || null,
            is_neutered ?? false,
            microchip_number || null,
            notes || null
        );

        res.status(201).json(pet);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

async function getPetsByUserId(req, res) {
    try {
        const { user_id } = req.params;

        const pets = await petModel.getPetsByUserId(user_id);

        res.status(200).json(pets);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

module.exports = {
    createPet,
    getPetsByUserId
};