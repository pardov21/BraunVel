const appointmentModel = require(
    "../models/appointmentModel"
);

async function createAppointment(req, res) {
    try {
        const {
            user_id,
            pet_id,
            veterinarian_id,
            reason_id,
            notes,
            appointment_date,
            appointment_time
        } = req.body;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const appointmentDate = new Date(
            `${appointment_date}T00:00:00`
        );

        if (appointmentDate < today) {
            return res.status(400).json({
                error: "No puedes agendar una cita en una fecha pasada"
            });
        }

        const hasAppointment =
            await appointmentModel.veterinarianHasAppointment(
                veterinarian_id,
                appointment_date,
                appointment_time
            );

        if (hasAppointment) {
            return res.status(409).json({
                error: "El veterinario ya tiene una cita en ese horario"
            });
        }

        const appointment =
            await appointmentModel.createAppointment(
                user_id,
                pet_id,
                veterinarian_id,
                reason_id,
                notes || null,
                appointment_date,
                appointment_time
            );

        res.status(201).json(appointment);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

async function getAppointmentsByUserId(req, res) {
    try {
        const { user_id } = req.params;

        const appointments =
            await appointmentModel.getAppointmentsByUserId(
                user_id
            );

        res.status(200).json(appointments);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

async function getAppointmentById(req, res) {
    try {
        const { id } = req.params;

        const appointment =
            await appointmentModel.getAppointmentById(id);

        if (!appointment) {
            return res.status(404).json({
                error: "Cita no encontrada"
            });
        }

        res.status(200).json(appointment);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

async function getVeterinarianById(req, res) {
    try {
        const { veterinarian_id } = req.params;

        const veterinarian =
            await appointmentModel.getVeterinarianById(
                veterinarian_id
            );

        if (!veterinarian) {
            return res.status(404).json({
                error: "Veterinario no encontrado"
            });
        }

        res.status(200).json(veterinarian);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
}

module.exports = {
    createAppointment,
    getAppointmentsByUserId,
    getAppointmentById,
    getVeterinarianById
};
