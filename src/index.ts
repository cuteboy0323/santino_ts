import { GestoDeUsuarios } from "./models/gestor-de-usuarios";
import { crearUsuario } from "./utils/crear-usuario";
import { Rol } from "./enums/rol.enum";
import { State } from "./enums/state.enum";

const gestor = new GestoDeUsuarios();

const user1 = crearUsuario(1, "Santino", "santy@mail.com", Rol.Admin);
const user2 = crearUsuario(2, "Alejandro", "ale@mail.com", Rol.Admin);
const user3 = crearUsuario(3, "Florencia", "flopy@mail.com", Rol.Usuario);
const user4 = crearUsuario(4, "Hugo", "hugo@mail.com", Rol.Usuario);
const user5 = crearUsuario(5, "Griselda", "griselda@mail.com", Rol.Invitado);

gestor.agregarUsuario(user1);
gestor.agregarUsuario(user2);
gestor.agregarUsuario(user3);
gestor.agregarUsuario(user4);
gestor.agregarUsuario(user5);


console.log("Antes de las modificaciones")
gestor.listarUsuarios();

const usuarioEncontrado = gestor.buscarPorEmail("santy@mail.com");
console.log("Usuario Encontrado: ", usuarioEncontrado);

const usuarioEncontrado2 = gestor.buscarPorEmail("ale@mail.com");
console.log("Usuario Encontrado: ", usuarioEncontrado2);


gestor.modificarUsuario(4, {nombre: "Hugo Orlando", activo: State.Inactive})

gestor.modificarUsuario(3, {rol: Rol.Invitado})


console.log("Luego de las modificaciones")
gestor.listarUsuarios();