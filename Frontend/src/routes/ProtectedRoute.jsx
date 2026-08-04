import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import HomePage from "../pages/public/index.jsx";

function ProtectedRoute({ children }) {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/" element={<HomePage />} />;
    }

    return children;
}

export default ProtectedRoute;