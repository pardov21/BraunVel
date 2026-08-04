const userProfileModel = require("../models/userProfileModel");

async function createUserProfile(req, res) {
    try {
        const { user_id, first_name, last_name, birth_date, birth_time  } = req.body;

        const userProfile = await userProfileModel.createUserProfile(
            user_id, 
            first_name, 
            last_name, 
            birth_date, 
            birth_time
        );

        res.status(201).json(userProfile);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: err.message
        });
    }
}

module.exports = {
    createUserProfile
};

