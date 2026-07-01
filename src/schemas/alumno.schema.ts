import {z} from "zod";

export const crearAlumnoSchema = z.object({
    nombre: z.string().min(2),
    apellido: z.string().min(2),
    telefono : z.string().optional(),
    fechaNac: z.string().optional()
});

export const actualizarAlumnoSchema = z.object({
    nombre: z.string().min(2).optional(),
    apellido: z.string().min(2).optional(),
    telefono : z.string().optional(),
    fechaNac: z.string().optional()
})

export type CrearAlumnoDTO = z.infer<typeof crearAlumnoSchema>;
export type ActualizarAlumnoDTO = z.infer<typeof actualizarAlumnoSchema>;