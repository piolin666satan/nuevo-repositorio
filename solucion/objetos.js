// Taller de Investigación sobre Objetos en JavaScript
// Nombre del estudiante: [Santiago Sanchez Rojas.]

// Parte 1: El Mundo de los Objetos

// Investigación #1: Objeto Literal
// 1. Define qué es un objeto literal en JavaScript.
/**
 * Escribe tu explicación aquí:
 * Un objeto literal es una forma de crear objetos de manera directa en el codigo de javaScript
 * tienen la peculiar forma de declararce con llaves "{}" y tener un clave y un valor por ejemplo nombre:'Santiago', anios: 19
 */

// 2. Muestra la sintaxis básica para crear un objeto literal.
// Escribe el código aquí

const objeto = {
    nombre: 'Santiago',
    anios: 19
}

// 3. Crea un objeto literal llamado `computador` con 5 propiedades.
// Escribe el código aquí
const computador = {
    monitor: 1,
    teclado: 'el computador tiene teclado',
    mause: true,
    cablesUsb: [1,2,3],
    procesador: {
    nucleo: 1,
    memoriaCache: '374.27kb'
    }
}

// Muestra el objeto `computador` en la consola.
console.log(computador);

// Investigación #2: Objeto por Constructor
// 1. Define qué es un objeto por constructor y su diferencia con el literal.
/**
 * Escribe tu explicación aquí:
 * Un objeto por constructor es una funcion que se utiliza como plantilla para crear y inicializar nuevas instancias asignando estos parametros en una nueva variable
 */

function Producto1(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
    this.saludar = function() {
        console.log(`Hola, soy un ${this.nombre} y mi precio es: ${this.precio}`)
    }
}

const producto1 = new Producto1('Computador', 100000)
const producto2 = new Producto1('Mause', 150000)

console.log(producto1.nombre);
producto2.saludar();


// 2. Crea un objeto utilizando el constructor `new Object()` y asígnale las mismas propiedades del objeto `computador`.
// Escribe el código aquí

const computadorPorConstructor = Object();

// Asigna las propiedades aquí
computadorPorConstructor.monitor = 1;
computadorPorConstructor.teclado = 'el computador tiene teclado';
computadorPorConstructor.mause = true;
computadorPorConstructor.cablesUsb = [1,2,3];
computadorPorConstructor.procesador = {
    nucleo: 1,
    memoriaCache: '374.27kb'
}

// Muestra el objeto `computadorPorConstructor` en la consola.
console.log(computadorPorConstructor);

// 3. Crea una función constructora llamada `Producto` y crea dos instancias.
// Escribe la función constructora aquí

function Producto2(nombre, precio) {
    this.nombre = nombre
    this.precio = precio
}

// Crea dos instancias de `Producto`
// Escribe el código aquí
const producto11 = new Producto2('Computador', 700000);
const producto22 = new Producto2('Mause', 150000);

// Muestra las instancias en la consola

console.log("Instancia 1 de Producto:", producto11);
console.log("Instancia 2 de Producto:", producto22);
