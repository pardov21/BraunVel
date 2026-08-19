import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AppointmentForm from "../../components/forms/AppointmentForm";

function NewAppointmentPage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    function handleAppointmentCreated() {
        navigate("/appointments");
    }

    return (
        <div>
            <AppointmentForm
                userId={user?.id}
                onAppointmentCreated={handleAppointmentCreated}
            />
        </div>
    );
}

export default NewAppointmentPage;