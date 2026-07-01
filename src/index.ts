import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import {errorHandler} from "./middlewares/errorHandler";

import authRouter from "./routes/auth.routes";
import alumnoRouter from "./routes/alumno.routes";
import pagoRouter from "./routes/pago.routes";
import dashboardRouter from "./routes/dashboard.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const limiter = rateLimit({
    windowMs: 15*60 *1000,
    max:100,
    message: {error: "Demasiadas peticiones"}
});

app.use(helmet());
app.use(limiter);
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET","POST","PUT","DELETE","PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.use("/api/auth",authRouter);
app.use("/api/alumnos",alumnoRouter);
app.use("/api/pagos",pagoRouter);
app.use("/api/dashboard",dashboardRouter)

app.use(errorHandler);

app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})