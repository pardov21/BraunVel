import { useEffect, useState } from "react";
import { createPet } from "../../services/petService";

import {
    getSpecies,
    getBreedsBySpeciesId
} from "../../services/animalCatalogService";
import "../../styles/petForm.css";

function PetForm({ userId, onPetCreated }) {
    const [formData, setFormData] = useState({
        species_id: "",
        breed_id: "",
        name: "",
        sex: "",
        birth_date: "",
        weight: "",
        color: "",
        is_neutered: false,
        microchip_number: "",
        notes: ""
    });

    const [species, setSpecies] = useState([]);
    const [breeds, setBreeds] = useState([]);

    const [loading, setLoading] = useState(false);
    const [loadingSpecies, setLoadingSpecies] = useState(false);
    const [loadingBreeds, setLoadingBreeds] = useState(false);

    const [error, setError] = useState("");

    useEffect(() => {
        async function loadSpecies() {
            try {
                setLoadingSpecies(true);
                setError("");

                const data = await getSpecies();

                setSpecies(data);

            } catch (err) {
                console.error(
                    "Error al cargar las especies:",
                    err
                );

                setError(
                    "No se pudieron cargar las especies"
                );

            } finally {
                setLoadingSpecies(false);
            }
        }

        loadSpecies();
    }, []);

    useEffect(() => {
        async function loadBreeds() {
            if (!formData.species_id) {
                setBreeds([]);
                return;
            }

            try {
                setLoadingBreeds(true);
                setError("");

                const data =
                    await getBreedsBySpeciesId(
                        formData.species_id
                    );

                setBreeds(data);

            } catch (err) {
                console.error(
                    "Error al cargar las razas:",
                    err
                );

                setError(
                    "No se pudieron cargar las razas"
                );

            } finally {
                setLoadingBreeds(false);
            }
        }

        loadBreeds();

    }, [formData.species_id]);

    function handleChange(e) {
        const {
            name,
            value,
            type,
            checked
        } = e.target;

        if (name === "species_id") {
            setFormData((prev) => ({
                ...prev,
                species_id: value,
                breed_id: ""
            }));

            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const petData = {
                user_id: userId,

                species_id: Number(
                    formData.species_id
                ),

                breed_id:
                    formData.breed_id
                        ? Number(formData.breed_id)
                        : null,

                name: formData.name,

                sex: formData.sex,

                birth_date:
                    formData.birth_date || null,

                weight:
                    formData.weight
                        ? Number(formData.weight)
                        : null,

                color:
                    formData.color || null,

                is_neutered:
                    formData.is_neutered,

                microchip_number:
                    formData.microchip_number || null,

                notes:
                    formData.notes || null
            };

            console.log(
                "Mascota a enviar:",
                petData
            );

            const newPet =
                await createPet(petData);

            console.log(
                "Mascota creada:",
                newPet
            );

            if (onPetCreated) {
                onPetCreated(newPet);
            }

            setFormData({
                species_id: "",
                breed_id: "",
                name: "",
                sex: "",
                birth_date: "",
                weight: "",
                color: "",
                is_neutered: false,
                microchip_number: "",
                notes: ""
            });

            setBreeds([]);

        } catch (err) {
            console.error(
                "Error al registrar mascota:",
                err
            );

            setError(err.message);

        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            className="pet-form"
            onSubmit={handleSubmit}
        >
            <h2>Registrar mascota</h2>

            {error && (
                <p className="pet-form-error">
                    {error}
                </p>
            )}

            <div className="pet-form-grid">

                <div className="pet-form-group">
                    <label htmlFor="name">
                        Nombre
                    </label>

                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="pet-form-group">
                    <label htmlFor="species_id">
                        Especie
                    </label>

                    <select
                        id="species_id"
                        name="species_id"
                        value={formData.species_id}
                        onChange={handleChange}
                        disabled={loadingSpecies}
                        required
                    >
                        <option value="">
                            {loadingSpecies
                                ? "Cargando especies..."
                                : "Selecciona una especie"}
                        </option>

                        {species.map((animalSpecies) => (
                            <option
                                key={animalSpecies.id}
                                value={animalSpecies.id}
                            >
                                {animalSpecies.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="pet-form-group">
                    <label htmlFor="breed_id">
                        Raza
                    </label>

                    <select
                        id="breed_id"
                        name="breed_id"
                        value={formData.breed_id}
                        onChange={handleChange}
                        disabled={
                            !formData.species_id ||
                            loadingBreeds
                        }
                    >
                        <option value="">
                            {!formData.species_id
                                ? "Primero selecciona una especie"
                                : loadingBreeds
                                    ? "Cargando razas..."
                                    : "Selecciona una raza"}
                        </option>

                        {breeds.map((breed) => (
                            <option
                                key={breed.id}
                                value={breed.id}
                            >
                                {breed.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="pet-form-group">
                    <label htmlFor="sex">
                        Sexo
                    </label>

                    <select
                        id="sex"
                        name="sex"
                        value={formData.sex}
                        onChange={handleChange}
                        required
                    >
                        <option value="">
                            Selecciona el sexo
                        </option>

                        <option value="MALE">
                            Macho
                        </option>

                        <option value="FEMALE">
                            Hembra
                        </option>

                        <option value="UNKNOWN">
                            Desconocido
                        </option>
                    </select>
                </div>

                <div className="pet-form-group">
                    <label htmlFor="birth_date">
                        Fecha de nacimiento
                    </label>

                    <input
                        id="birth_date"
                        type="date"
                        name="birth_date"
                        value={formData.birth_date}
                        onChange={handleChange}
                    />
                </div>

                <div className="pet-form-group">
                    <label htmlFor="weight">
                        Peso (kg)
                    </label>

                    <input
                        id="weight"
                        type="number"
                        step="0.01"
                        min="0"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                    />
                </div>

                <div className="pet-form-group">
                    <label htmlFor="color">
                        Color
                    </label>

                    <input
                        id="color"
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                    />
                </div>

                <div className="pet-form-group">
                    <label htmlFor="microchip_number">
                        Número de microchip
                    </label>

                    <input
                        id="microchip_number"
                        type="text"
                        name="microchip_number"
                        value={formData.microchip_number}
                        onChange={handleChange}
                    />
                </div>

                <div className="pet-form-checkbox">
                    <input
                        id="is_neutered"
                        type="checkbox"
                        name="is_neutered"
                        checked={formData.is_neutered}
                        onChange={handleChange}
                    />

                    <label htmlFor="is_neutered">
                        Esterilizado
                    </label>
                </div>

                <div className="pet-form-group pet-form-full">
                    <label htmlFor="notes">
                        Notas
                    </label>

                    <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows="4"
                    />
                </div>

            </div>

            <div className="pet-form-actions">
                <button
                    className="pet-form-button"
                    type="submit"
                    disabled={loading || loadingSpecies}
                >
                    {loading
                        ? "Guardando..."
                        : "Registrar mascota"}
                </button>
            </div>
        </form>
    );
}

export default PetForm;