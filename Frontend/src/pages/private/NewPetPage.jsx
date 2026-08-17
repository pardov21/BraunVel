import { useNavigate } from "react-router-dom";
import PetForm from "../../components/pets/PetForm";
import { useAuth } from "../../context/AuthContext";

function NewPetPage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    function handlePetCreated() {
        navigate("/pets");
    }

    return (
        <div>
            <PetForm
                userId={user?.id}
                onPetCreated={handlePetCreated}
            />
        </div>
    );
}

export default NewPetPage;