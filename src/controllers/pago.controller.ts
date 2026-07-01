import { Response} from "express";
import { RequestConUsuario } from "../middlewares/auth.midleware";
import { asyncHandler } from "../utils/asyncHandler";
import * as PagoService from "../services/pago.service";


export const obtenerTodos = asyncHandler(
    async(req:RequestConUsuario,res:Response  )=>{
    const academiaId = req.usuario!.academiaId;
    const pagos = await PagoService.obtenerTodos(academiaId);
    
    res.json(pagos);
} 
)

export const obtenerPorAlumno = asyncHandler(async(req:RequestConUsuario,res: Response)=>{
    const academiaId = req.usuario!.academiaId;
    const alumnoId = Number(req.params.alumnoId);

    const pagos = await PagoService.obtenerPorAlumno(alumnoId,academiaId)

    res.json(pagos)
})

export const crear = asyncHandler(async(req:RequestConUsuario,res:Response)=>{
    const academiaId = req.usuario!.academiaId;
    const pago = await PagoService.crear(req.body,academiaId)

    res.status(201).json(pago)
})

export const actualizar = asyncHandler(async(req:RequestConUsuario,res:Response)=>{
    const academiaId = req.usuario!.academiaId;
    const id = Number(req.params.id );
    const pago = await PagoService.actualizar(id,req.body,academiaId);
    res.json(pago)

})











