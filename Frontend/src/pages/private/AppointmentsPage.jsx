import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getAppointmentsByUserId } from "../../services/appointmentService";
import "../../styles/appointments.css";

function AppointmentsPage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadAppointments() {
            if (!user?.id) return;

            try {
                setLoading(true);

                const data = await getAppointmentsByUserId(
                    user.id
                );

                setAppointments(data);

            } catch (err) {
                console.error(err);
                setError("No se pudieron cargar las citas");

            } finally {
                setLoading(false);
            }
        }

        loadAppointments();
    }, [user?.id]);

    return (
        <div className="appointments-page">

            <div className="appointments-header">
                <div>
                    <h1>Mis citas</h1>

                    <p>
                        Consulta y administra las citas de tus mascotas.
                    </p>
                </div>

                <button
                    type="button"
                    className="new-appointment-button"
                    onClick={() =>
                        navigate("/appointments/new")
                    }
                >
                    + Nueva cita
                </button>
            </div>

            {loading ? (
                <p>Cargando citas...</p>

            ) : error ? (
                <p className="appointments-error">
                    {error}
                </p>

            ) : appointments.length === 0 ? (
                <div className="empty-appointments">
                    <h2>No tienes citas programadas</h2>

                    <p>
                        Agenda una consulta para alguna de tus mascotas.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/appointments/new")
                        }
                    >
                        Solicitar cita
                    </button>
                </div>

            ) : (
                <div className="appointments-grid">

                    {appointments.map((appointment) => (
                        <div
                            className="appointment-card"
                            key={appointment.id}
                        >
                            <div className="appointment-card-header">
                                <div>
                                    <span className="appointment-label">
                                        Mascota
                                    </span>

                                    <h2>
                                        {appointment.pet_name}
                                    </h2>
                                </div>

                                <span className="appointment-date">
                                    {new Date(
                                        appointment.appointment_date
                                    ).toLocaleDateString()}
                                </span>
                            </div>

                            <div className="appointment-card-body">

                                <p>
                                    <strong>Motivo:</strong>{" "}
                                    {appointment.reason}
                                </p>

                                <p>
                                    <strong>Hora:</strong>{" "}
                                    {appointment.appointment_time}
                                </p>

                                {appointment.notes && (
                                    <p>
                                        <strong>Notas:</strong>{" "}
                                        {appointment.notes}
                                    </p>
                                )}

                            </div>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default AppointmentsPage;