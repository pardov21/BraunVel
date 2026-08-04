const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");

async function createUser(req, res) {
    try {
        const { role_id, email, password } = req.body;

        if (!role_id || !email || !password) {
            return res.status(400).json({
                error: "Todos los campos son obligatorios"
            });
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(
            password, 
            saltRounds
        );


        const user = await userModel.createUser(
            role_id,
            email,
            hashedPassword
        );

           return res.status(201).json({
            message: "Usuario creado correctamente",
            user: {
                id: user.id,
                role_id: user.role_id,
                email: user.email,
                is_active: user.is_active,
                created_at: user.created_at
            }
        });

    } catch (error) {
        console.error("Error al crear usuario:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "El correo ya está registrado"
            });
        }

        return res.status(500).json({
            message: "Error al crear el usuario"
        });
    }
}

async function getAllUsers(req, res) {
    try {
        const users = await userModel.getAllUsers();

        return res.status(200).json({
            total: users.length,
            users: users
        });
    } catch (error) {
        console.error("Error al consultar usuarios:", error);

        return res.status(500).json({
            message: "Error al consultar los usuarios"
        });
    }
}

async function getUserById(req, res) {
    try {
        const { id } = req.params;

        const user = await userModel.getUserById(id);

        if (!user) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            });
        }

        return res.status(200).json({
            user
        });
    } catch (error) {
        console.error("Error al consultar usuario:", error);

        return res.status(500).json({
            message: "Error al consultar el usuario"
        });
    }
}

module.exports = {
    createUser,
    getAllUsers,
    getUserById
};