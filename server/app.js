
import express from "express";
import routes from "./routes/index.js";

const app = express();

const origensPermitidas = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
].filter(Boolean);

app.use((req, res, next) => {
  const origem = req.headers.origin;

  res.vary("Origin");

  if (origem && origensPermitidas.includes(origem)) {
    res.setHeader("Access-Control-Allow-Origin", origem);
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  }

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json({ limit: "1mb" }));
app.use("/api", routes);

app.use((req, res) => {
  res.status(404).json({ error: "Rota não encontrada." });
});

app.use((error, req, res, _next) => {
  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "JSON inválido no corpo da requisição.",
    });
  }

  if (error?.type === "entity.too.large") {
    return res.status(413).json({
      error: "Corpo da requisição excede o tamanho permitido.",
    });
  }

  console.error("Erro não tratado:", error);

  return res.status(500).json({
    error: "Não foi possível processar a requisição.",
  });
});

export default app;
