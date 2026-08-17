import { useNavigate } from "react-router-dom";
import LoginForm from "../../components/forms/LoginForm";
import "../../styles/loginPage.css";

function HomePage() {
  const navigate = useNavigate();

  function goToRegister() {
    navigate("/register");
  }

  return (
    <main className="login-page">
      <div className="login-card">

        <div className="login-header">
          <h1>BraunVel</h1>
          <p>Veterinaria en línea para cuidar a tus mascotas</p>
        </div>

        <LoginForm />

        <div className="login-register">
          <span>¿Aún no tienes una cuenta?</span>

          <button
            type="button"
            onClick={goToRegister}
          >
            Registrarse
          </button>
        </div>

      </div>
    </main>
  );
}

export default HomePage;