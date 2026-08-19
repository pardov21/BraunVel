const API_URL = "http://localhost:3000/api";

export async function createAppointment(appointmentData) {
    const response = await fetch(
        `${API_URL}/appointments`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(appointmentData)
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Error al crear la cita"
        );
    }

    return data;
}

export async function getAppointmentsByUserId(userId) {
    const response = await fetch(
        `${API_URL}/appointments/user/${userId}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Error al obtener las citas"
        );
    }

    return data;
}

export async function getAppointmentReasons() {
    const response = await fetch(
        `${API_URL}/appointment-reasons`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error ||
            "Error al obtener las razones de cita"
        );
    }

    return data;
}
export async function getVeterinarianById(veterinarianId) {
    const response = await fetch(
        `${API_URL}/appointments/veterinarian/${veterinarianId}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error ||
            "Error al obtener el veterinario"
        );
    }

    return data;
}