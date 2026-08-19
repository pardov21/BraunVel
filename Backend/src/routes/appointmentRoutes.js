const express = require("express");

const router = express.Router();

const appointmentController = require(
    "../controllers/appointmentController"
);

router.post(
    "/",
    appointmentController.createAppointment
);

router.get(
    "/veterinarian/:veterinarian_id",
    appointmentController.getVeterinarianById
);

router.get(
    "/user/:user_id",
    appointmentController.getAppointmentsByUserId
);

router.get(
    "/:id",
    appointmentController.getAppointmentById
);

module.exports = router;