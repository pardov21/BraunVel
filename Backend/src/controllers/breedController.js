const breedModel = require("../models/breedModel");

async function getBreedsBySpeciesId(req, res) {
    try {
        const { species_id } = req.params;

        const breeds =
            await breedModel.getBreedsBySpeciesId(
                species_id
            );

        res.status(200).json(breeds);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

module.exports = {
    getBreedsBySpeciesId
};