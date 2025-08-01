import { Usuario } from "../interfaces/usuario.interface";
import { Rol } from "../enums/rol.enum";
import { State } from "../enums/state.enum";


export function crearUsuario(
    id: number,
    nombre: string,
    email: string,
    rol: Rol,
    activo: State = State.Active
): Usuario {
    return {
        id,
        nombre,
        email,
        rol, 
        activo
    }
}