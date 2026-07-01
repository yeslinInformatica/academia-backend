import { Router } from "express";
import { validar } from "../middlewares/validar";
import { registroSchema,loginSchema } from "../schemas/auth.schema";
import * as AuthController from "../controllers/auth.controller"

const router = Router();

router.post("/registro",validar(registroSchema),AuthController.registro)
router.post("/login",validar(loginSchema),AuthController.login)

export default router;