import { Router } from "express";
import doadoresRoutes from "./doadores.js";
import doacoesRoutes from "./doacoes.js";
import healthRoutes from "./health.js";
import itensRoutes from "./itens.js";
import categoriasRoutes from "./categorias.js";
import usuariosRoutes from "./usuarios.js";
import authRoutes, { autenticar } from "../auth.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);

router.use(autenticar);

router.use("/doadores", doadoresRoutes);
router.use("/itens", itensRoutes);
router.use("/categorias", categoriasRoutes);
router.use("/doacoes", doacoesRoutes);
router.use("/usuarios", usuariosRoutes);

export default router;
