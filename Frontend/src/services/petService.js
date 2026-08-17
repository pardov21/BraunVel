const API_URL = "http://localhost:3000/api/pets";

export async function createPet(petData) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(petData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Error al crear la mascota");
    }

    return data;
}

export async function getPetsByUserId(userId) {
    const response = await fetch(`${API_URL}/user/${userId}`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Error al obtener las mascotas");
    }

    return data;
}