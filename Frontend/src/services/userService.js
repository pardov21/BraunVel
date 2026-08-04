const API_URL = "http://localhost:3000/api";

export async function createUser(user) {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(user),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "No se pudo crear el usuario");
  }

  return data;
}

export async function createUserProfile(profileData){
  const response = await fetch(`${API_URL}/userProfile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profileData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || "No se pudo crear el perfil del usuario");
  }

  return data;
}