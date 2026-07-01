import { Response,Request,NextFunction  } from "express";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

export class AppError extends Error {
    statusCode: number;

    constructor(mensaje:string, statusCode:number){
        super(mensaje);
        this.statusCode = statusCode;
    }
}

export const errorHandler = (err: AppError,req:Request, res: Response, next:NextFunction )=>{

     if (err instanceof PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return res.status(400).json({ message: "El valor ya está registrado — debe ser único" });
    }
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Registro no encontrado" });
    }
  }
    const statusCode = err.statusCode || 500;
    const mensaje = err.message || "Error interno del servidor";

    console.log(`[ERROR] ${statusCode} = ${mensaje}`);

    res.status(statusCode).json({
        message:mensaje,
        status:statusCode
    })
}