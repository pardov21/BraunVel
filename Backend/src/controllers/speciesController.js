const speciesModel = require("../models/speciesModel");

async function getAllSpecies(req, res) {
    try {
        const species = await speciesModel.getAllSpecies();

        res.status(200).json(species);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

module.exports = {
    getAllSpecies
};