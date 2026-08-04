const express = require("express");
const cors = require("cors");

const app = express();

const usersRoutes = require("./routes/users");
const userProfileRoutes = require("./routes/userProfile");
const authRoutes = require("./routes/authRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/users", usersRoutes);
app.use("/api/userProfile", userProfileRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;