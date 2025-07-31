import { Rol } from "../enums/rol.enum"

export interface Usuario {
    id: number,
    nombre: string,
    email: string,
    activo: boolean,
    rol: Rol
}