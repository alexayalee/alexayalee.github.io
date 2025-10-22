const express = require("express");
const cors = require("cors");
const path = require("path");
const apiRoutes = require("./routes/api");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Servir la carpeta del frontend 
app.use(express.static(path.join(__dirname, "../frontEstudiantes")));

// Rutas de la API
app.use("/api", apiRoutes);

// Ruta por defecto
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontEstudiantes/index.html"));
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Servidor escuchando en http://localhost:${PORT}`);
});
