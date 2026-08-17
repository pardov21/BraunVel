import { useAuth } from "../../context/AuthContext.jsx";

function DashboardPage() {
    const { user } = useAuth();

    return (
        <section>
            <h2>Bienvenido a BraunVel</h2>

            <p>Tu sesión está activa.</p>

            <p>
                Nombre: <strong>{user?.first_name} {user?.last_name}</strong>
            </p>
        </section>
    );
}

export default DashboardPage;