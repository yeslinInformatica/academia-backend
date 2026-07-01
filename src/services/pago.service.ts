import prisma from "../config/db";
import { AppError } from "../middlewares/errorHandler";
import type { CrearPagoDTO,ActualizarPagoDTO } from "../schemas/pago.schema";
import * as AlumnoService from "./alumno.service"


export const obtenerTodos = async(academiaId:number)=>{
    return await prisma.pago.findMany({
        where:{
            alumno:{academiaId}
        },
        include:{
            alumno: {
                select: { nombre:true, apellido:true}
            }
        }
    })
}

export const obtenerPorAlumno = async(alumnoId:number,academiaId:number)=>{
    await AlumnoService.obtenerPorId(alumnoId,academiaId);

    return await prisma.pago.findMany({
        where: {alumnoId}
    })
}    

export const crear = async(datos:CrearPagoDTO,academiaId:number)=>{
    await AlumnoService.obtenerPorId(datos.alumnoId, academiaId)

    return await prisma.pago.create({
        data: {
            alumnoId: datos.alumnoId,
            monto: datos.monto,
            mes: datos.mes,
            estado:datos.estado ?? "PENDIENTE"
        }
    })
}

export const actualizar = async (id:number,datos:ActualizarPagoDTO,academiaId:number)=>{

    const pago = await prisma.pago.findFirst({
        where:{id,alumno: {academiaId}}
    });

    if(!pago) throw new AppError("Pago no encontrado",404);

    return await prisma.pago.update({
        where: {id},
        data: datos
    })
}