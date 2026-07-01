import { z} from "zod";

export const registroSchema = z.object({
    nombre : z.string().min(2),
    email : z.string().email("Email invalido"),
    password : z.string().min(6),
    nombreAcademia: z.string().min(2)
});

export const loginSchema = z.object({
    email: z.string().email("Email invalido"),
    password: z.string()
});

export type RegistroDTO = z.infer<typeof registroSchema>;
export type LoginDTO = z.infer<typeof loginSchema >;