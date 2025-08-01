"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.crearUsuario = crearUsuario;
const state_enum_1 = require("../enums/state.enum");
function crearUsuario(id, nombre, email, rol, activo = state_enum_1.State.Active) {
    return {
        id,
        nombre,
        email,
        rol,
        activo
    };
}
