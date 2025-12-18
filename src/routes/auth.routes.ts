import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { authRequired } from "../middlewares/validateToken";

const router = Router();
const authController = new AuthController();

// POST: Registrar un nuevo Usuario
router.post("/register", authController.register);

// POST: Usuario inicia sesion
router.post("/login", authController.login);

// POST: Usuario cierra sesion
router.post("/logout", authController.logout);

// GET: Verificar Token
router.get("/verify", authController.verifyToken);

// GET: Perfil de Usuario
router.get("/profile", authRequired, authController.profile);

export default router;
