import { asyncHandler } from "../utils/asyncHandler";
import * as AuthService from "../services/auth.service";

export const registro =asyncHandler( async (req,res)=>{
    const datos = await AuthService.registro(req.body)

    res.status(201).json(
        datos
    )

})

export const login =asyncHandler( async (req,res)=>{
    const datos = await AuthService.login(req.body)

    res.status(200).json(
        datos
    )
})