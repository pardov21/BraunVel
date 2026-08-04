import {
    createContext, useContext, useState
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    const [token, setToken] = useState(storedToken);
    const [user, setUser] = useState(
        storedUser ? JSON.parse(storedUser) : null
    );

    function login(userData, userToken) {
        localStorage.setItem("token", userToken);
        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        setToken(userToken);
        setUser(userData);
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    }
    const isAuthenticated = Boolean(token);

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}