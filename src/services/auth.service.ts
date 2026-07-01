import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/db";
import type { RegistroDTO,LoginDTO } from "../schemas/auth.schema";
import { AppError } from "../middlewares/errorHandler";

export const registro = async (datos: RegistroDTO)=>{
 
    const existente = await prisma.usuario.findUnique({
        where:{email:datos.email}
    })

    if(existente) throw new AppError("El email ya registrado",400)

    const academia = await prisma.academia.create({
        data: {nombre:datos.nombreAcademia}
    });
    

    const passwordHash=await bcrypt.hash(datos.password,12);

    const usuario = await prisma.usuario.create({
        data:{
            nombre:datos.nombre,
            email: datos.email,
            password: passwordHash,
            academiaId: academia.id            
        },
        select: {
            id:true,
            nombre:true,
            email:true,
            rol:true,
            academiaId: true,
            createdAt:true
        }
    })

    const token = jwt.sign({
        id:usuario.id,
        email:usuario.email,
        rol:usuario.rol,
        academiaId:academia.id
    },process.env.JWT_SECRET!,
    {expiresIn:"7d"})    

    return {
        token,
        usuario
    }
  
}

export const login = async (datos:LoginDTO)=>{

    const usuario =await prisma.usuario.findUnique({where:{email:datos.email}})

    if(!usuario) throw new AppError("Credenciales invalidas",401);

    const passwordValido = await bcrypt.compare(datos.password, usuario.password);

    if(!passwordValido) throw new AppError("Credenciales invalidas",401)

    const token = jwt.sign(
        {
            id:usuario.id,
            email: usuario.email,
            rol: usuario.rol,
            academiaId: usuario.academiaId
        },
        process.env.JWT_SECRET!,
        {expiresIn:"7d"}
    );

    const {password,...usuarioSinPassword} = usuario;

    return {
        token,
        usuario:usuarioSinPassword
    }

}