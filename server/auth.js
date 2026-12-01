import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "./db.js";

export function autenticar(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({ error: "Token ausente." });
  }

  const match = /^Bearer\s+(.+)$/i.exec(authorization.trim());
  if (!match) {
    return res.status(401).json({ error: "Token inválido ou expirado." });
  }

  try {
    req.usuario = jwt.verify(match[1], process.env.JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: "Token inválido ou expirado." });
  }
}

const router = Router();

router.post("/login", async (req, res) => {
  const emailInformado = req.body?.email;
  const senha = req.body?.senha;

  if (
    typeof emailInformado !== "string" ||
    typeof senha !== "string" ||
    !emailInformado.trim() ||
    !senha
  ) {
    return res.status(400).json({ error: "E-mail e senha são obrigatórios." });
  }

  const email = emailInformado.trim().toLowerCase();

  try {
    const [usuarios] = await pool.execute(
      "SELECT id_usuario, nome, email, senha_hash, perfil, ativo FROM usuario WHERE email = ?",
      [email],
    );

    const usuario = usuarios[0];
    if (!usuario || !usuario.ativo) {
      return res.status(401).json({ error: "E-mail ou senha inválidos." });
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaValida) {
      return res.status(401).json({ error: "E-mail ou senha inválidos." });
    }

    const payload = {
      id: usuario.id_usuario,
      nome: usuario.nome,
      perfil: usuario.perfil,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "8h",
    });

    return res.json({
      token,
      usuario: {
        id_usuario: usuario.id_usuario,
        nome: usuario.nome,
        email: usuario.email,
        perfil: usuario.perfil,
      },
    });
  } catch (error) {
    console.error("Erro no login:", error);
    return res.status(500).json({ error: "Não foi possível realizar o login." });
  }
});

export default router;
