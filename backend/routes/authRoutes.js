const express = require("express");
const { registrar, login } = require("../controllers/authController");
const verificarToken = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/registro", registrar);
router.post("/login", login);

// Ejemplo de ruta protegida
router.get("/home", verificarToken, (req, res) => {
  res.json({
    message: "Bienvenido al Home",
    usuario: req.usuario
  });
});

module.exports = router;
