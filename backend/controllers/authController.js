const CryptoJS = require("crypto-js");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const { SECRET } = require("../config/jwt");

exports.registrar = (req, res) => {
  const { nombre, correo, contraseña, contrasena } = req.body;
  const pass = contraseña || contrasena;

  if (!nombre || !correo || !pass) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  const passwordHash = CryptoJS.SHA256(pass).toString();

  const sql = `
    INSERT INTO usuarios (nombre, correo, contraseña)
    VALUES (?, ?, ?)
  `;

  db.run(sql, [nombre, correo, passwordHash], function (err) {
    if (err) {
      return res.status(400).json({ error: "El correo ya está registrado" });
    }
    res.json({ message: "Usuario registrado correctamente" });
  });
};

exports.login = (req, res) => {
  const { correo, contraseña, contrasena } = req.body;
  const pass = contraseña || contrasena;

  if (!correo || !pass) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  const sql = `SELECT * FROM usuarios WHERE correo = ?`;

  db.get(sql, [correo], (err, usuario) => {
    if (err) return res.status(500).json({ error: "Error en el servidor" });

    if (!usuario) {
      return res.status(401).json({ error: "Correo o contraseña incorrectos" });
    }

    const passwordHash = CryptoJS.SHA256(pass).toString();

    if (passwordHash !== usuario.contraseña) {
      return res.status(401).json({ error: "Correo o contraseña incorrectos" });
    }

    const token = jwt.sign(
      { id: usuario.id, correo: usuario.correo },
      SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "Login exitoso",
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo
      }
    });
  });
};
