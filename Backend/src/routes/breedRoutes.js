const express = require("express");
const router = express.Router();

const breedController = require(
    "../controllers/breedController"
);

router.get(
    "/species/:species_id",
    breedController.getBreedsBySpeciesId
);

module.exports = router;