const API_URL = "http://localhost:3000/api";

export async function getSpecies() {
    const response = await fetch(`${API_URL}/species`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Error al obtener las especies"
        );
    }

    return data;
}

export async function getBreedsBySpeciesId(speciesId) {
    const response = await fetch(
        `${API_URL}/breeds/species/${speciesId}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Error al obtener las razas"
        );
    }

    return data;
}