import "dotenv/config";
import app from "./app.js";

if (!process.env.JWT_SECRET?.trim()) {
  console.error(
    "Erro de configuração: JWT_SECRET não está definido no arquivo .env."
  );
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
