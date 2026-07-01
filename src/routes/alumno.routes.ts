import { Router } from "express";
import { validar } from "../middlewares/validar";
import { authMiddleware } from "../middlewares/auth.midleware";

import { crearAlumnoSchema,actualizarAlumnoSchema } from "../schemas/alumno.schema";
import * as AlumnoController from "../controllers/alumno.controller";

const router = Router();

router.use(authMiddleware)

router.get("/",AlumnoController.obtenerTodos);
router.get("/:id",AlumnoController.obtenerPorId);
router.post("/",validar(crearAlumnoSchema),AlumnoController.crear);
router.put("/:id",validar(actualizarAlumnoSchema),AlumnoController.actualizar);
router.delete("/:id",AlumnoController.eliminar)
router.patch("/:id/reactivar",AlumnoController.reactivar)

export default router
