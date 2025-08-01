import { Usuario } from "../interfaces/usuario.interface";

export class GestoDeUsuarios {
    private usuarios: Usuario[] = [];

    agregarUsuario(usuario: Usuario): void{
        this.usuarios.push(usuario);
    }

    listarUsuarios(): void{
        this.usuarios.forEach((u) =>{
            console.log(`${u.nombre} (Rol: ${u.rol} - Estado: ${u.activo})`);
        })
    }

    modificarUsuario(id:number, cambios: Partial<Omit<Usuario, 'id'>>): void{
        const usuario = this.usuarios.find(u => u.id === id);
        if(!usuario) return  console.log("Usuario No encontrado.!");

        Object.assign(usuario, cambios);
        return  console.log("Usuario modificado con éxito.!")
    }

    buscarPorEmail(email: string): Usuario | undefined{
        return this.usuarios.find((u) => u.email === email);
    }
}