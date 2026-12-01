import { Router } from "express";
import pool from "../db.js";
import { handleDatabaseError } from "../route-utils.js";

const router = Router();

router.get("/", async (req, res) => {
  if (req.usuario?.perfil !== "coordenador") {
    return res.status(403).json({ error: "Apenas coordenadores podem consultar os usuários." });
  }

  try {
    const [usuarios] = await pool.query(
      "SELECT id_usuario, nome, email, perfil, ativo FROM usuario ORDER BY nome ASC",
    );
    return res.json(usuarios);
  } catch (error) {
    return handleDatabaseError(error, res);
  }
});

export default router;
