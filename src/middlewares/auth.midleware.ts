import { Request,Response,NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "./errorHandler";

export interface RequestConUsuario extends Request {
    usuario?: {
        id:number; 
        email:string;
        rol: string; 
        academiaId:number};
}

export const authMiddleware = (req:RequestConUsuario, res:Response,next:NextFunction )=>{

    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    if(!token) throw new AppError("No autorizado",401);

    const payload = jwt.verify(
        token,
        process.env.JWT_SECRET!,

    ) as {id:number; email:string; rol:string; academiaId:number };

    req.usuario = payload;
    next();

}