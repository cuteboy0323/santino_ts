"use strict";
let nombre = 'Alejandro';
let edad = 49;
let activo = true;
const mensaje = "¡Hola desde TypeScrip!";
console.log(mensaje);
// Funciones
function sumar(a, b) {
    return a + b;
}
console.log(sumar(4, 5));
console.log(sumar(1000, 1500));
function saludar(nombre) {
    console.log(`Hola ${nombre ?? 'Invitado'}! Como estas?`);
}
saludar("Santino");
saludar();
function saludarString(nombre) {
    return `Hola ${nombre ?? 'Invitado'}! Como estas?`;
}
console.log(saludarString("Santino"));
console.log(saludarString());
// Objetos, Interfaces y Type alias
const persona = {
    nombre: "Santino",
    edad: 20,
    email: "santino@mail.com"
};
const persona1 = {
    nombre: "Alejandro",
    edad: 49,
    email: "alejandro@mail.com"
};
const admin = {
    nombre: "Alejandro",
    rol: "admin"
};
const user = {
    nombre: "Pendorcho",
    rol: "user"
};
// Clases
class Animal {
    nombre;
    constructor(nombre // podes usar public, private, protected o readonly (scopes)
    ) {
        this.nombre = nombre;
        nombre = this.nombre;
    }
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}
// Union Types y Narrowing
let id; // Esta variable acepta ambos
id = 123;
id = "123";
id = false;
let prueba; // Permite cualquier asignacion
prueba = 123;
prueba = "123";
prueba = false;
prueba = [1, 2, 3];
function imprimir(valor) {
    if (typeof valor === "string") {
        console.log(valor.toLowerCase());
    }
    else {
        console.log(valor.toFixed(2));
    }
}
// Arrays, Tuplas y Enums
let numeros = [1, 23, 44];
let palabras = ["asd", "asd"];
let objetos = [{ clave: 1 }, { clave: 2 }, user, admin, persona, persona1, { nombre: "Alejandro", apellido: "Di Stefano" }];
let arrays; // Podes armar una array de lo que quieras
let matriz = [
    [1, 23, 44],
    [1, 23, 44],
    [1, 23, 44]
];
// Tuplas
let tuplaEjemplo = ["Santino", 20];
// Enums
var Rol;
(function (Rol) {
    Rol[Rol["Admin"] = 0] = "Admin";
    Rol[Rol["User"] = 1] = "User";
    Rol[Rol["Guest"] = 2] = "Guest";
})(Rol || (Rol = {}));
let administrador = Rol.Admin;
let usuario = Rol.User;
let invitado = Rol.Guest;
