import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.midleware";
import * as DashboardController from "../controllers/dashboard.controller";

const router = Router();
router.use(authMiddleware);
router.get("/",DashboardController.obtenerResumen);

export default router;