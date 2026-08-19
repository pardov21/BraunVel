import { useEffect, useState } from "react";
import {
    createAppointment,
    getAppointmentReasons,
    getVeterinarianById
} from "../../services/appointmentService";
import { getPetsByUserId } from "../../services/petService";
import "../../styles/appointmentForm.css";

const appointmentTimes = [
    { value: "07:00", label: "7:00 AM" },
    { value: "07:30", label: "7:30 AM" },
    { value: "08:00", label: "8:00 AM" },
    { value: "08:30", label: "8:30 AM" },
    { value: "09:00", label: "9:00 AM" },
    { value: "09:30", label: "9:30 AM" },
    { value: "10:00", label: "10:00 AM" },
    { value: "10:30", label: "10:30 AM" },
    { value: "11:00", label: "11:00 AM" },
    { value: "11:30", label: "11:30 AM" },
    { value: "12:00", label: "12:00 PM" },
    { value: "12:30", label: "12:30 PM" },
    { value: "13:00", label: "1:00 PM" },
    { value: "13:30", label: "1:30 PM" },
    { value: "14:00", label: "2:00 PM" },
    { value: "14:30", label: "2:30 PM" },
    { value: "15:00", label: "3:00 PM" },
    { value: "15:30", label: "3:30 PM" },
    { value: "16:00", label: "4:00 PM" },
    { value: "16:30", label: "4:30 PM" },
    { value: "17:00", label: "5:00 PM" },
    { value: "17:30", label: "5:30 PM" },
    { value: "18:00", label: "6:00 PM" },
    { value: "18:30", label: "6:30 PM" },
    { value: "19:00", label: "7:00 PM" },
    { value: "19:30", label: "7:30 PM" }
];

function AppointmentForm({
    userId,
    onAppointmentCreated
}) {
    const [formData, setFormData] = useState({
        pet_id: "",
        veterinarian_id: "",
        reason_id: "",
        notes: "",
        appointment_date: "",
        appointment_time: ""
    });

    const [pets, setPets] = useState([]);
    const [reasons, setReasons] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [veterinarian, setVeterinarian] = useState(null);

    const today = new Date().toLocaleDateString("en-CA");

    useEffect(() => {
        async function loadVeterinarian() {

            if (!formData.pet_id) {
                setVeterinarian(null);

                setFormData((prev) => ({
                    ...prev,
                    veterinarian_id: ""
                }));

                return;
            }

            const selectedPet = pets.find(
                (pet) =>
                    pet.id === Number(formData.pet_id)
            );

            if (!selectedPet?.veterinarian_id) {
                setVeterinarian(null);

                setFormData((prev) => ({
                    ...prev,
                    veterinarian_id: ""
                }));

                return;
            }

            try {
                const data =
                    await getVeterinarianById(
                        selectedPet.veterinarian_id
                    );

                setVeterinarian(data);

                setFormData((prev) => ({
                    ...prev,
                    veterinarian_id:
                        selectedPet.veterinarian_id
                }));

            } catch (err) {
                console.error(err);

                setError(
                    "No se pudo cargar el veterinario de esta mascota"
                );
            }
        }

        loadVeterinarian();

    }, [formData.pet_id, pets]);

    const availableTimes = appointmentTimes.filter((time) => {
        if (!formData.appointment_date) {
            return true;
        }

        if (formData.appointment_date !== today) {
            return true;
        }

        const now = new Date();

        const [hours, minutes] = time.value
            .split(":")
            .map(Number);

        const appointmentTime = new Date();

        appointmentTime.setHours(
            hours,
            minutes,
            0,
            0
        );

        return appointmentTime > now;
    });

    useEffect(() => {
        async function loadPets() {
            if (!userId) return;

            try {
                const data = await getPetsByUserId(userId);

                setPets(data);

            } catch (err) {
                console.error(err);

                setError(
                    "No se pudieron cargar tus mascotas"
                );
            }
        }

        loadPets();

    }, [userId]);

    useEffect(() => {
        async function loadReasons() {
            try {
                const data =
                    await getAppointmentReasons();

                setReasons(data);

            } catch (err) {
                console.error(err);

                setError(
                    "No se pudieron cargar los motivos de consulta"
                );
            }
        }

        loadReasons();

    }, []);

    function handleChange(event) {
        const { name, value } = event.target;

        /*
         * Si cambia la fecha, también limpiamos
         * la hora seleccionada.
         *
         * Esto evita que alguien seleccione una
         * hora, cambie la fecha a hoy y conserve
         * una hora que ya haya pasado.
         */
        if (name === "appointment_date") {
            setFormData((prev) => ({
                ...prev,
                appointment_date: value,
                appointment_time: ""
            }));

            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setLoading(true);
            setError("");

            const appointmentData = {
                user_id: userId,

                pet_id: Number(
                    formData.pet_id
                ),

                veterinarian_id: Number(
                    formData.veterinarian_id
                ),

                reason_id: Number(
                    formData.reason_id
                ),

                notes:
                    formData.notes || null,

                appointment_date:
                    formData.appointment_date,

                appointment_time:
                    formData.appointment_time
            };

            const newAppointment =
                await createAppointment(
                    appointmentData
                );

            if (onAppointmentCreated) {
                onAppointmentCreated(
                    newAppointment
                );
            }

        } catch (err) {
            console.error(err);

            setError(err.message);

        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            className="appointment-form"
            onSubmit={handleSubmit}
        >
            <div className="appointment-form-header">
                <h2>Solicitar cita</h2>

                <p>
                    Agenda una consulta para tu mascota
                </p>
            </div>

            {error && (
                <p className="appointment-form-error">
                    {error}
                </p>
            )}

            <div className="appointment-form-grid">

                <div className="appointment-form-group">
                    <label htmlFor="pet_id">
                        Mascota
                    </label>

                    <select
                        id="pet_id"
                        name="pet_id"
                        value={formData.pet_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">
                            Selecciona una mascota
                        </option>

                        {pets.map((pet) => (
                            <option
                                key={pet.id}
                                value={pet.id}
                            >
                                {pet.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="appointment-form-group">
                    <label>
                        Veterinario
                    </label>

                    {veterinarian ? (
                        <div className="appointment-veterinarian">
                            <strong>
                                {veterinarian.first_name}{" "}
                                {veterinarian.last_name}
                            </strong>


                        </div>
                    ) : (
                        <div className="appointment-veterinarian-empty">
                            {formData.pet_id
                                ? "Esta mascota no tiene veterinario asignado"
                                : "Selecciona una mascota"}
                        </div>
                    )}
                </div>

                <div className="appointment-form-group appointment-form-full">
                    <label htmlFor="reason_id">
                        Motivo de consulta
                    </label>

                    <select
                        id="reason_id"
                        name="reason_id"
                        value={formData.reason_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">
                            Selecciona un motivo
                        </option>

                        {reasons.map((reason) => (
                            <option
                                key={reason.id}
                                value={reason.id}
                            >
                                {reason.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="appointment-form-group">
                    <label htmlFor="appointment_date">
                        Fecha
                    </label>

                    <input
                        id="appointment_date"
                        name="appointment_date"
                        type="date"
                        value={
                            formData.appointment_date
                        }
                        onChange={handleChange}
                        min={today}
                        required
                    />
                </div>

                <div className="appointment-form-group">
                    <label htmlFor="appointment_time">
                        Hora
                    </label>

                    <select
                        id="appointment_time"
                        name="appointment_time"
                        value={
                            formData.appointment_time
                        }
                        onChange={handleChange}
                        disabled={
                            !formData.appointment_date
                        }
                        required
                    >
                        <option value="">
                            {!formData.appointment_date
                                ? "Primero selecciona una fecha"
                                : "Selecciona una hora"}
                        </option>

                        {availableTimes.map((time) => (
                            <option
                                key={time.value}
                                value={time.value}
                            >
                                {time.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="appointment-form-group appointment-form-full">
                    <label htmlFor="notes">
                        Notas adicionales
                    </label>

                    <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Describe brevemente lo que sucede con tu mascota..."
                        rows="4"
                    />
                </div>

            </div>

            <div className="appointment-form-actions">
                <button
                    className="appointment-form-button"
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? "Agendando..."
                        : "Solicitar cita"}
                </button>
            </div>
        </form>
    );
}

export default AppointmentForm;