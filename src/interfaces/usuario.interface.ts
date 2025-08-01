import { Rol } from "../enums/rol.enum"
import { State } from "../enums/state.enum"


export interface Usuario {
    id: number,
    nombre: string,
    email: string,
    activo: State,
    rol: Rol
}