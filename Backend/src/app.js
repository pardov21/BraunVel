const express = require("express");
const cors = require("cors");

const app = express();

const usersRoutes = require("./routes/users");
const userProfileRoutes = require("./routes/userProfile");
const authRoutes = require("./routes/authRoutes");
const petRoutes = require("./routes/petRoutes");
const speciesRoutes = require("./routes/speciesRoutes");
const breedRoutes = require("./routes/breedRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const appointmentReasonRoutes = require("./routes/appointmentReasonRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/users", usersRoutes);
app.use("/api/appointment-reasons", appointmentReasonRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/userProfile", userProfileRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/pets", petRoutes);
app.use("/api/species", speciesRoutes);
app.use("/api/breeds", breedRoutes);

module.exports = app;