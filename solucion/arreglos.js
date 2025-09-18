// Taller de Investigación sobre Arreglos en JavaScript
// Nombre del estudiante: [Santiago Sanchez Rojas.]

// Parte 2: El Universo de los Arreglos

// Investigación #3: Fundamentos de los Arreglos
// 1. Define qué es un arreglo en JavaScript.
/**
 * Escribe tu explicación aquí:
 * Un arreglo es lo que se utiliza para guardar varios tipos de datos en una sola variable
 */

// 2. Explica para qué se utilizan los arreglos en el desarrollo de software.
/**
 * Escribe tu explicación aquí:
 * Los arreglos se utilizan para almacenar datos de forma organizada en el codigo tambien se utilizan para no perder informacion y encasillarla
 */

// 3. Crea un ejemplo de un arreglo que contenga múltiples tipos de datos.
// Escribe el código aquí
const array = [1,'Santiago',true,[1,2,3],objeto = {
    nombre: 'santiago',
    edad: 19
}]

// Muestra el arreglo `arregloMixto` en la consola.

console.log(array);

// Investigación #4: Métodos Mutables (Mutable Methods)
// 1. Define qué es un método mutable.
/**
 * Escribe tu explicación aquí:
 * Un método mutable es aquel que actualiza el objeto o array original sin nececidad de crear otro
 */

// 2. Investiga y aplica 8 métodos de arreglos que sean mutables.
console.log("--- MÉTODOS MUTABLES ---");

// Método 1: [push()]
// Descripción: agrega uno o mas elementos al final de un array
// Ejemplo:

let numeros = [1,2,3]
console.log('--- ANTES ---')
console.log(numeros)
numeros.push(4, 5)
console.log('--- DESPUES ---')
console.log(numeros);


// Método 2: [pop()]
// Descripción: Elimina el ultimo elemento del arreglo
// Ejemplo:
const frutas = ['manzana', 'banana', 'cereza']
console.log('--- ANTES ---')
console.log(frutas);
frutas.pop()
console.log('--- DESPUES ---')
console.log(frutas)
// Método 3: [shift()]
// Descripción: elimina el primer elemento del arreglo
// Ejemplo: 
const colores = ['rojo','azul','verde']
console.log('--- ANTES ---')
console.log(colores)
colores.shift()
console.log('--- DESPUES ---')
console.log(colores)

// Método 4: [unshift()]
// Descripción: Agrega uno o mas elemntos al inicio del arreglo
// Ejemplo:
const letras = ['b','c','d']
console.log('--- ANTES ---')
console.log(letras)
letras.unshift('a')
console.log('--- DESPUES ---')
console.log(letras)

// Método 5: [slpice()]
// Descripción: sirve para agregar,eliminar o remplazar elemntos en cualquier pocision
// Ejemplo:
const animales = ['perros','gatos','conejos']

//Eliminar
animales.splice(1,1)
console.log(animales)

//Agregar
animales.splice(1,0, 'Elefante')
console.log(animales);

//Remplazar
animales.splice(2,1, 'Hamster')
console.log(animales);

// Método 6: [sort()]
// Descripción: ordena el arreglo mutando el original
// Ejemplo:
const numeros2 = [3,6,1,4,9,2,5]
console.log('--- ANTES ---')
console.log(numeros2)
numeros2.sort()
console.log('--- DESPUES ---')
console.log(numeros2)

// Investigación #5: Métodos Inmutables (Immutable Methods)
// 1. Define qué es un método inmutable y por qué son importantes.
/**
 * Escribe tu explicación aquí:
 * Un método inmutable es aquel que... no se puede modificar el valor del arreglo orginal existente si no que devuelve un nuevo arreglo
 */

// 2. Investiga y aplica 10 métodos de arreglos que sean inmutables.
console.log("\n--- MÉTODOS INMUTABLES ---");

// Método 1: [object.assign()]
// Descripción: crea una copia con propiedades nuevas o modificadas
// Ejemplo:

let persona = {
    nombre: 'Santiago',
    edad: 18
};

let copia = Object.assign({}, persona, {edad: 19})

console.log('--- ANTES ---')
console.log(persona)
console.log('--- DESPUES ---')
console.log(copia)


// Método 2: [spread{...}]
// Descripción: copia el objeto sin mutarlo
// Ejemplo:

let original = {
    a: 1,
    b: 2
};

let nuevo = {...original, c: 3}

console.log('--- ANTES ---')
console.log(original)
console.log('--- DESPUES ---')
console.log(nuevo)


// Método 3: [join()]
// Descripción: convierte los elementos de un String, sin modificar el arreglo
// Ejemplo:

let palabras = ['Hola,','mundo'];
let frase = palabras.join(' ');

console.log('--- ANTES ---')
console.log(palabras)
console.log('--- DESPUES ---')
console.log(frase)
