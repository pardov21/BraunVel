const express = require("express");
const router = express.Router();

const appointmentReasonController = require(
    "../controllers/appointmentReasonController"
);

router.get(
    "/",
    appointmentReasonController.getAllAppointmentReasons
);

module.exports = router;