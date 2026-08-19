const appointmentReasonModel = require(
    "../models/appointmentReasonModel"
);

async function getAllAppointmentReasons(req, res) {
    try {
        const reasons =
            await appointmentReasonModel.getAllAppointmentReasons();

        res.status(200).json(reasons);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

module.exports = {
    getAllAppointmentReasons
};