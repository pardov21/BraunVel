import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function PrivateLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <div>
            <header>
                <h1>IshaVel</h1>

                <p>{user?.email}</p>

                <button type="button" onClick={handleLogout}>
                    Cerrar sesión
                </button>
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default PrivateLayout;