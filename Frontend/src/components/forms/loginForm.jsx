import { useState } from "react";
import { login as loginRequest } from "../../services/authService";
import { useAuth } from "../../context/context.jsx";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(event) {

    event.preventDefault();

    try {

      const response = await login({

        email,
        password

      });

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