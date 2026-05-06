const express = require("express");
const cors = require("cors");

const eventRoutes = require("./routes/events");

const app = express();

// Permitir JSON
app.use(express.json());

// Permitir acesso externo
app.use(cors());

app.use("/events", eventRoutes);

// Rota de teste
app.get("/", (req, res) => {
  res.send("API rodando 🚀");
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});


