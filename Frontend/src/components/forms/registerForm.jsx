import { useState } from "react";
import { createUser, createUserProfile } from "../../services/userService";
import "../../styles/register.css";


function RegisterForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    phone: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    console.log("1. Entró a handleSubmit");
    console.log("2. Datos del formulario:", formData);

    try {
      const userData = {
        role_id: 2, // Asignar el role_id correspondiente para un usuario normal
        email: formData.email,
        password: formData.password,
      };
      console.log("3. Datos del usuario a enviar al backend:", userData);

      const newUser = await createUser(userData);
      console.log("4. Usuario creado:", newUser);

      const profileData = {
        user_id: newUser.user.id,
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone
      };

      console.log("5. Datos del perfil a enviar al backend:", profileData);

      const newProfile = await createUserProfile(profileData);
      console.log("6. Perfil creado:", newProfile);


    } catch (error) {
      console.error("Error al crear el usuario o el perfil:", error);
    }
  }

  return (
    <form
      className="register-form"
      onSubmit={handleSubmit}
    >


      <div className="register-form-row">
        <div className="register-form-group">
          <label htmlFor="first-name">
            Nombre
          </label>

          <input
            id="first-name"
            className="register-form-input"
            name="first_name"
            type="text"
            value={formData.first_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="register-form-group">
          <label htmlFor="last-name">
            Apellido
          </label>

          <input
            id="last-name"
            className="register-form-input"
            name="last_name"
            type="text"
            value={formData.last_name}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="register-form-group">
        <label htmlFor="phone-number">
          Número de teléfono
        </label>

        <input
          id="phone-number"
          className="register-form-input"
          name="phone"
          type="tel"
          placeholder="+52 442 000 0000"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>
      <div className="register-form-group">
        <label htmlFor="register-email">
          Correo electrónico
        </label>

        <input
          id="register-email"
          className="register-form-input"
          name="email"
          type="email"
          placeholder="correo@ejemplo.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="register-form-group">
        <label htmlFor="register-password">
          Contraseña
        </label>

        <input
          id="register-password"
          className="register-form-input"
          name="password"
          type="password"
          placeholder="Ingresa una contraseña"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      <button
        className="register-form-button"
        type="submit"
      >
        Crear cuenta
      </button>
    </form>
  );
}

export default RegisterForm;