var nombre = 'Alejandro';
var edad = 49;
var activo = true;
var mensaje = "¡Hola desde TypeScrip!";
console.log(mensaje);
// Funciones
function sumar(a, b) {
    return a + b;
}
console.log(sumar(4, 5));
console.log(sumar(1000, 1500));
function saludar(nombre) {
    console.log("Hola ".concat(nombre !== null && nombre !== void 0 ? nombre : 'Invitado', "! Como estas?"));
}
saludar("Santino");
saludar();
function saludarString(nombre) {
    return "Hola ".concat(nombre !== null && nombre !== void 0 ? nombre : 'Invitado', "! Como estas?");
}
console.log(saludarString("Santino"));
console.log(saludarString());
// Objetos, Interfaces y Type alias
var persona = {
    nombre: "Santino",
    edad: 20,
    email: "santino@mail.com"
};
var persona1 = {
    nombre: "Alejandro",
    edad: 49,
    email: "alejandro@mail.com"
};
var admin = {
    nombre: "Alejandro",
    rol: "admin"
};
var user = {
    nombre: "Pendorcho",
    rol: "user"
};
// Clases
var Animal = /** @class */ (function () {
    function Animal(nombre // podes usar public, private, protected o readonly (scopes)
    ) {
        this.nombre = nombre;
        nombre = this.nombre;
    }
    Animal.prototype.saludar = function () {
        return "Hola, soy ".concat(this.nombre);
    };
    return Animal;
}());
// Union Types y Narrowing
var id; // Esta variable acepta ambos
id = 123;
id = "123";
id = false;
var prueba; // Permite cualquier asignacion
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
var numeros = [1, 23, 44];
var palabras = ["asd", "asd"];
var objetos = [{ clave: 1 }, { clave: 2 }, user, admin, persona, persona1, { nombre: "Alejandro", apellido: "Di Stefano" }];
var arrays; // Podes armar una array de lo que quieras
var matriz = [
    [1, 23, 44],
    [1, 23, 44],
    [1, 23, 44]
];
// Tuplas
var tuplaEjemplo = ["Santino", 20];
// Enums
var Rol;
(function (Rol) {
    Rol[Rol["Admin"] = 0] = "Admin";
    Rol[Rol["User"] = 1] = "User";
    Rol[Rol["Guest"] = 2] = "Guest";
})(Rol || (Rol = {}));
var administrador = Rol.Admin;
var usuario = Rol.User;
var invitado = Rol.Guest;
