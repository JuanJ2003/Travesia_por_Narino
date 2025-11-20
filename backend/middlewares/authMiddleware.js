const jwt = require("jsonwebtoken");
const { SECRET } = require("../config/jwt");

function verificarToken(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ error: "Acceso denegado. Falta token." });
  }

  jwt.verify(token, SECRET, (err, user) => {
    if (err) {
      return res.status(401).json({ error: "Token inválido o expirado." });
    }

    req.usuario = user;
    next();
  });
}

module.exports = verificarToken;
