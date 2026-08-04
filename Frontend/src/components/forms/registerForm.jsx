import { useState } from "react";
import { createUser, createUserProfile } from "../../services/userService";


function RegisterForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    birth_date: "",
    birth_time: ""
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
        birth_date: formData.birth_date,
        birth_time: formData.birth_time,

      };

      console.log("5. Datos del perfil a enviar al backend:", profileData);

      const newProfile = await createUserProfile(profileData);
      console.log("6. Perfil creado:", newProfile);


    } catch (error) {
      console.error("Error al crear el usuario o el perfil:", error);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="register-email">Correo electrónico</label>

        <input
          id="register-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="register-password">Contraseña</label>

        <input
          id="register-password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="first-name">Nombre</label>

        <input
          id="first-name"
          name="first_name"
          type="text"
          value={formData.first_name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="last-name">Apellido</label>

        <input
          id="last-name"
          name="last_name"
          type="text"
          value={formData.last_name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="birth-date">Fecha de nacimiento</label>

        <input
          id="birth-date"
          name="birth_date"
          type="date"
          value={formData.birth_date}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="birth-time">Hora de nacimiento</label>

        <input
          id="birth-time"
          name="birth_time"
          type="time"
          value={formData.birth_time}
          onChange={handleChange}
        />
      </div>

      <button type="submit">
        Crear cuenta
      </button>
    </form>
  );
}

export default RegisterForm;