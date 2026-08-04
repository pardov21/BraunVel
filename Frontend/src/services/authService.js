const AUTH_URL = "http://localhost:3000/api/auth/login";

export async function login(credentials) {

    const response = await fetch(AUTH_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(credentials)

    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}