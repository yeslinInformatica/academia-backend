import {z} from "zod";

export const crearPagoSchema = z.object({
    alumnoId : z.number(),
    monto : z.number().positive(),
    mes : z.string().min(7).max(7),
    estado : z.enum(["PENDIENTE" , "PAGADO" , "ATRASADO" ]).default("PENDIENTE").optional() 
});

export const actualizarPagoSchema = z.object({
    estado:z.enum(["PENDIENTE","PAGADO","ATRASADO"])
})

export type CrearPagoDTO = z.infer<typeof crearPagoSchema>
export type ActualizarPagoDTO = z.infer<typeof actualizarPagoSchema>