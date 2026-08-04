import { useAuth } from "../../context/AuthContext.jsx";

function DashboardPage() {
    const { user } = useAuth();

    return (
        <section>
            <h2>Bienvenido a IshaVel</h2>

            <p>Tu sesión está activa.</p>

            <p>
                Correo: <strong>{user?.email}</strong>
            </p>
        </section>
    );
}

export default DashboardPage;