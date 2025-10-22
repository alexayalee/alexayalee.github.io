const express = require("express");
const router = express.Router();

// Simulación de base de datos
const usuarios = [
  { cuenta: "admin", contrasena: "1234" },
  { cuenta: "alexa", contrasena: "yalee" }
];

// Ruta POST para login
router.post("/login", (req, res) => {
  const { cuenta, contrasena } = req.body;

  // Validación de campos
  if (!cuenta || !contrasena) {
    return res.status(400).json({ error: "Debe ingresar cuenta y contraseña" });
  }

  // Buscar usuario
  const user = usuarios.find(u => u.cuenta === cuenta && u.contrasena === contrasena);

  if (user) {
    return res.json({ usuario: { cuenta: user.cuenta } });
  } else {
    return res.status(401).json({ error: "Credenciales incorrectas" });
  }
});

module.exports = router;
