import { Response,Request,NextFunction } from "express";
import { ZodType,ZodError } from "zod";

export const validar = (schema: ZodType) =>{

    return (req:Request, res:Response, next : NextFunction)=>{
        const resultado = schema.safeParse(req.body);

        if(!resultado.success){
            const error = resultado.error as ZodError;

            res.status(400).json({
                error: "Datos invalidos",
                detalles: error.issues.map(e=>({
                    campo: e.path.join("."),
                    mensaje: e.message
                }))
            });

            return;
        }

        req.body = resultado.data;
        next();
    }
}