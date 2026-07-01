import { Router } from "express";
import { validar } from "../middlewares/validar";
import { authMiddleware } from "../middlewares/auth.midleware";

import * as PagosController from "../controllers/pago.controller";
import { crearPagoSchema, actualizarPagoSchema } from '../schemas/pago.schema';

const router = Router();

router.use(authMiddleware)

router.get("/",PagosController.obtenerTodos);
router.get("/alumno/:alumnoId", PagosController.obtenerPorAlumno)
router.post("/",validar(crearPagoSchema),PagosController.crear)
router.put("/:id",validar(actualizarPagoSchema),PagosController.actualizar)


export default router;