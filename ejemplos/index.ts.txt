let nombre: string = 'Alejandro';
let edad: number = 49;
let activo: boolean = true;

const mensaje: string = "¡Hola desde TypeScrip!";
console.log(mensaje);

// Funciones
function sumar(a: number, b: number): number {
    return a + b;
}

console.log(sumar(4, 5));
console.log(sumar(1000, 1500));

function saludar(nombre?: string): void {
    console.log(`Hola ${nombre ?? 'Invitado'}! Como estas?`);
}
saludar("Santino");
saludar();

function saludarString(nombre?: string): string {
    return `Hola ${nombre ?? 'Invitado'}! Como estas?`;
}

console.log(saludarString("Santino"))
console.log(saludarString())

// Objetos, Interfaces y Type alias

const persona: {
    nombre: string;
    edad: number;
    email:string;
} = {
    nombre: "Santino",
    edad: 20,
    email: "santino@mail.com"
}

// Interface

interface Persona {
    nombre: string,
    edad: number,
    email: string
}

const persona1: Persona = {
    nombre: "Alejandro",
    edad: 49,
    email: "alejandro@mail.com"
}

// Type alias

type Usuario = {
    nombre: string;
    rol: "admin" | "user";
}

const admin: Usuario = {
    nombre: "Alejandro",
    rol: "admin"
}

const user: Usuario = {
    nombre: "Pendorcho",
    rol: "user"
}

// Clases
class Animal{
    constructor(
        public nombre:string // podes usar public, private, protected o readonly (scopes)
    ) {
        nombre = this.nombre
    }

    saludar(): string{
        return `Hola, soy ${this.nombre}`;
    }
}

// Union Types y Narrowing

let id:number | string | boolean; // Esta variable acepta ambos
id = 123;
id = "123";
id = false

let prueba: any // Permite cualquier asignacion
prueba = 123;
prueba = "123";
prueba = false;
prueba = [1,2,3];

function imprimir(valor: number | string):void{
    if(typeof valor === "string"){
        console.log(valor.toLowerCase());
    } else {
        console.log(valor.toFixed(2));
    }
}

// Arrays, Tuplas y Enums

let numeros: number[] = [1,23,44];
let palabras: string[] = ["asd", "asd"];
let objetos: object[] = [{clave:1},{clave:2}, user, admin, persona, persona1, {nombre: "Alejandro", apellido: "Di Stefano"}]
let arrays: any[] // Podes armar una array de lo que quieras

let matriz: number[][] = [
    [1,23,44],
    [1,23,44],
    [1,23,44]
];

// Tuplas

let tuplaEjemplo: [string, number] = ["Santino", 20];

// Enums

enum Rol {
    Admin,
    User,
    Guest
}

let administrador: Rol = Rol.Admin;
let usuario: Rol = Rol.User;
let invitado: Rol = Rol.Guest;
