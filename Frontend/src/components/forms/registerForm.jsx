import { useState } from "react";
import { createUser, createUserProfile } from "../../services/userService";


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
        <label htmlFor="phone-number">Número de teléfono</label>

        <input
          id="phone-number"
          name="phone"
          type="text"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>


      <button type="submit">
        Crear cuenta
      </button>
    </form>
  );
}

export default RegisterForm;