const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Correo y contraseña son obligatorios"
            });
        }

        const user = await userModel.getUserByEmail(email);

        if (!user) {
            return res.status(401).json({
                message: "Correo o contraseña incorrectos"
            });
        }

        if (!user.is_active) {
            return res.status(403).json({
                message: "La cuenta está desactivada"
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: "Correo o contraseña incorrectos"
            });
        }

        const token = jwt.sign(
            {
                user_id: user.id,
                role_id: user.role_id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.status(200).json({
            message: "Inicio de sesión correcto",
            token,
            user: {
                id: user.id,
                role_id: user.role_id,
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name
            }
        });
    } catch (error) {
        console.error("Error al iniciar sesión:", error);

        return res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}

module.exports = {
    login
};