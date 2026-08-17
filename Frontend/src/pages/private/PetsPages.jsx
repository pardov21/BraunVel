import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPetsByUserId } from "../../services/petService";
import { useAuth } from "../../context/AuthContext";
import "../../styles/pets.css";

function PetsPage() {
    const [pets, setPets] = useState([]);

    const { user } = useAuth();
    const navigate = useNavigate();

    const userId = user?.id;

    async function loadPets() {
        if (!userId) return;

        try {
            const data = await getPetsByUserId(userId);
            setPets(data);
        } catch (err) {
            console.error("Error al cargar mascotas:", err);
        }
    }

    useEffect(() => {
        loadPets();
    }, [userId]);

    function handleNewPet() {
        navigate("/pets/new");
    }

    return (
        <div className="pets-page">
            <div className="pets-header">
                <div>
                    <h1>Mis mascotas</h1>
                    <p>Administra los perfiles de tus mascotas.</p>
                </div>

                <button
                    type="button"
                    className="new-pet-button"
                    onClick={handleNewPet}
                >
                    + Registrar nueva mascota
                </button>
            </div>

            {pets.length === 0 ? (
                <div className="empty-pets">
                    <h2>No tienes mascotas registradas</h2>
                    <p>
                        Registra tu primera mascota para comenzar.
                    </p>

                    <button
                        type="button"
                        onClick={handleNewPet}
                    >
                        Registrar mascota
                    </button>
                </div>
            ) : (
                <div className="pets-grid">
                    {pets.map((pet) => (
                        <div
                            className="pet-card"
                            key={pet.id}
                        >
                            <div className="pet-card-header">
                                <div className="pet-avatar">
                                    {pet.species === "Perro"
                                        ? "🐶"
                                        : pet.species === "Gato"
                                            ? "🐱"
                                            : pet.species === "Ave"
                                                ? "🐦"
                                                : "🐾"}
                                </div>

                                <div>
                                    <h2>{pet.name}</h2>

                                    <p>
                                        {pet.species}
                                    </p>
                                </div>
                            </div>

                            <div className="pet-card-body">
                                <p>
                                    <strong>Raza:</strong>{" "}
                                    {pet.breed || "Sin raza"}
                                </p>

                                <p>
                                    <strong>Sexo:</strong>{" "}
                                    {pet.sex === "MALE"
                                        ? "Macho"
                                        : pet.sex === "FEMALE"
                                            ? "Hembra"
                                            : "Desconocido"}
                                </p>

                                <p>
                                    <strong>Peso:</strong>{" "}
                                    {pet.weight
                                        ? `${pet.weight} kg`
                                        : "No registrado"}
                                </p>

                                <p>
                                    <strong>Color:</strong>{" "}
                                    {pet.color || "No registrado"}
                                </p>
                            </div>

                            <button
                                type="button"
                                className="pet-details-button"
                                onClick={() =>
                                    navigate(`/pets/${pet.id}`)
                                }
                            >
                                Ver perfil
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default PetsPage;