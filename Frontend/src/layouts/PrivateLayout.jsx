import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/privateLayout.css";


function PrivateLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <div>
            <nav className="navbar">
                <div className="navbar-brand">
                    <h1>BraunVel</h1>
                </div>

                <div className="navbar-links">
                    <NavLink to="/dashboard">
                        Inicio
                    </NavLink>

                    <NavLink to="/pets">
                        Mis mascotas
                    </NavLink>

                    <NavLink to="/appointments">
                        Citas
                    </NavLink>
                </div>

                <div className="navbar-user">
                    <span>
                        Hola, {user?.first_name}
                    </span>

                    <button
                        type="button"
                        onClick={handleLogout}
                    >
                        Cerrar sesión
                    </button>
                </div>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default PrivateLayout;