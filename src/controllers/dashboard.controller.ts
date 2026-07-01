import { Response,Request } from "express"
import prisma from "../config/db"
import { RequestConUsuario } from "../middlewares/auth.midleware"

export const obtenerResumen = async (req:RequestConUsuario, res:Response) =>{
    const academiaId = req.usuario!.academiaId;
    const mesActual = new Date().toISOString().slice(0,7);
console.log("Mes actual:", mesActual);

    const [
        totalAlumnos,
        pagosPendientes,
        pagosPagados,
        montoRecaudado
    ] = await Promise.all([
        prisma.alumno.count({
            where: {academiaId,activo:true}
        }),
        prisma.pago.count({
            where: {alumno: {academiaId}, estado: "PENDIENTE",mes:mesActual}
        }),
        prisma.pago.count({
            where: {alumno: {academiaId},estado: "PAGADO",mes:mesActual}
        }),
        prisma.pago.aggregate({
            where: {alumno: {academiaId}, estado:"PAGADO",mes:mesActual},
            _sum: {monto:true}
        })
    ]);

    res.json({
        totalAlumnos,
        pagosPendientes,
        pagosPagados,
        montoRecaudado: montoRecaudado._sum.monto ?? 0
    })
}