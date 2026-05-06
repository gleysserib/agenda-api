const express = require("express");
const router = express.Router();

// Lista temporária (depois vamos usar banco)
let eventos = [];

// Criar evento
router.post("/", (req, res) => {
  const evento = req.body;
  eventos.push(evento);
  res.json(evento);
});

// Listar eventos
router.get("/", (req, res) => {
  res.json(eventos);
});

// Deletar evento
router.delete("/:id", (req, res) => {
  eventos = eventos.filter((_, index) => index != req.params.id);
  res.send("Evento deletado");
});

module.exports = router;
