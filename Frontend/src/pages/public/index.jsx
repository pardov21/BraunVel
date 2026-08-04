import { useNavigate } from "react-router-dom";
import LoginForm from "../../components/forms/LoginForm";

function HomePage() {
  const navigate = useNavigate();

  function goToRegister() {
    navigate("/register");
  }

  return (
    <main>
      <h1>IshaVel</h1>

      <LoginForm />

      <button type="button" onClick={goToRegister}>
        Registrarse
      </button>
    </main>
  );
}

export default HomePage;