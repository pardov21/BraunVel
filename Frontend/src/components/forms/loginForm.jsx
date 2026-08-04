import { useState } from "react";
import { login as loginRequest } from "../../services/authService";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(event) {

    event.preventDefault();

    try {

      const response = await loginRequest({
        email,
        password
      });

      console.log("RESPONSE COMPLETA:", response);

      if (!response.user || !response.token) {
        throw new Error(
          "La respuesta del backend no contiene user o token"
        );
      }


      login(response.user, response.token);
      navigate("/dashboard");



    } catch (error) {

      console.error(error);

    }

  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">Correo electrónico</label>

        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="password">Contraseña</label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>

      <button type="submit">
        Iniciar sesión
      </button>
    </form>
  );
}

export default LoginForm;