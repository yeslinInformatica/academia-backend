import { Response } from "express";
import { RequestConUsuario } from "../middlewares/auth.midleware";
import * as AlumnoService from "../services/alumno.service";
import { asyncHandler } from "../utils/asyncHandler";

export const obtenerTodos = asyncHandler( async (req: RequestConUsuario,res:Response)=>{
    const academiaId = req.usuario!.academiaId;
    const alumnos = await AlumnoService.obtenerTodos(academiaId)

    res.json(
        alumnos
    )
})

export const obtenerPorId =asyncHandler( async (req:RequestConUsuario,res:Response)=>{
    const academiaId = req.usuario!.academiaId;
    const id = Number(req.params.id)

    const alumno = await AlumnoService.obtenerPorId(id,academiaId)

    res.json(alumno)
}
)

export const crear =asyncHandler( async (req:RequestConUsuario,res:Response)=>{
    const academiaId = req.usuario!.academiaId;

    const alumno = await AlumnoService.crear(req.body , academiaId)

    res.status(201).json(alumno)
})

export const actualizar =asyncHandler( async (req:RequestConUsuario,res:Response)=>{
    const academiaId = req.usuario!.academiaId;
    const id = Number(req.params.id )
    const alumno = await AlumnoService.actualizar(id,req.body,academiaId);

    res.status(200).json(alumno)
})

export const eliminar =asyncHandler( async (req:RequestConUsuario,res:Response)=>{
    const academiaId = req.usuario!.academiaId;
    const id = Number(req.params.id);

    await AlumnoService.eliminar(id,academiaId);

    res.status(204).send()
})

export const reactivar =asyncHandler( async (req:RequestConUsuario,res:Response)=>{
    const academiaId = req.usuario!.academiaId;
    const id = Number(req.params.id);
    const alumno = await AlumnoService.reactivar(id,academiaId);
    res.json(alumno)
})





