const app = require("./app");
const pool = require("./config/database");

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    try {
        await pool.query("SELECT NOW()");
        console.log("✅ Conectado a PostgreSQL");
        console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    } catch (error) {
        console.error("❌ Error conectando a PostgreSQL");
        console.error(error);
    }
});