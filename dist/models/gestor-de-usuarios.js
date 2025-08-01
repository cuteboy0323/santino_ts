"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GestoDeUsuarios = void 0;
class GestoDeUsuarios {
    usuarios = [];
    agregarUsuario(usuario) {
        this.usuarios.push(usuario);
    }
    listarUsuarios() {
        this.usuarios.forEach((u) => {
            console.log(`${u.nombre} (Rol: ${u.rol} - Estado: ${u.activo})`);
        });
    }
    modificarUsuario(id, cambios) {
        const usuario = this.usuarios.find(u => u.id === id);
        if (!usuario)
            return console.log("Usuario No encontrado.!");
        Object.assign(usuario, cambios);
        return console.log("Usuario modificado con éxito.!");
    }
    buscarPorEmail(email) {
        return this.usuarios.find((u) => u.email === email);
    }
}
exports.GestoDeUsuarios = GestoDeUsuarios;
