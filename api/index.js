import "dotenv/config";
import app from "../server/app.js";

if (!process.env.JWT_SECRET?.trim()) {
  throw new Error("JWT_SECRET não está configurado.");
}

export default app;
