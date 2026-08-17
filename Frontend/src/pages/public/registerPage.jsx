import RegisterForm from "../../components/forms/registerForm";
import "../../styles/register.css";

function RegisterPage() {
  return (
    <main className="register-page">
      <div className="register-card">

        <div className="register-header">
          <h1>Crear cuenta</h1>

          <p>
            Regístrate para comenzar a cuidar a tus mascotas con BraunVel.
          </p>
        </div>

        <RegisterForm />

      </div>
    </main>
  );
}

export default RegisterPage;