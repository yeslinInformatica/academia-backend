import prisma from "../config/db";
import { AppError } from "../middlewares/errorHandler";
import type { CrearAlumnoDTO,ActualizarAlumnoDTO } from "../schemas/alumno.schema";

export const obtenerTodos = async (academiaId:number) =>{

    return await prisma.alumno.findMany({where:{academiaId:academiaId}});   

}

export const obtenerPorId = async (id:number, academiaId:number)=>{
    const alumno = await prisma.alumno.findFirst({
        where:{id,academiaId}});

    if(!alumno) throw new AppError("Alumno no encontrado",404)

    return alumno
}

export const crear = async (datos: CrearAlumnoDTO, academiaId:number) =>{
    const alumno = await prisma.alumno.create({
        data: {...datos,
            fechaNac:datos.fechaNac ? new Date(datos.fechaNac) : null,
            academiaId}
    })

    return alumno
}


export const actualizar = async (id:number, datos: ActualizarAlumnoDTO,academiaId:number) =>{
    await obtenerPorId(id,academiaId);
    
    return await prisma.alumno.update({
        where: {id},
        data:{...datos,
            fechaNac : datos.fechaNac ? new Date(datos.fechaNac) : undefined,
        }
})
   
}


export const eliminar = async (id:number , academiaId:number) =>{
    
    await obtenerPorId(id,academiaId)
    return prisma.alumno.update({where: {id},data : {activo:false}})

    
}

export const reactivar = async(id:number,academiaId:number)=>{
    await obtenerPorId(id,academiaId);

    return await prisma.alumno.update({
        where: {id},
        data: { activo:true}
    })
}