import express from "express";
import cors from "cors";

const app = express();
const PORT = 8080;

app.use(express.json());

// CORS (ajusta o origin depois)
app.use(cors({
  origin: "*", // para testes apenas
}));

// Rota de teste simples
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "🚀"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend a funcionar 🚀"
  });
});

// Rota com params
app.get("/hello/:name", (req, res) => {
  const { name } = req.params;
  res.json({
    greeting: `Olá ${name}!`
  });
});

// Rota POST
app.post("/echo", (req, res) => {
  res.json({
    received: req.body
  });
});

app.listen(PORT, () => {
  console.log(`✅ BE a correr em http://localhost:${PORT}`);
});
