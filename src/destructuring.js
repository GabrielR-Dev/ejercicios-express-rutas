const { separador , separadorSlash } = require('./utils')

let x = [1,2,3,4,5,6,7,8,9,10]

const [y , z, a ] = x

console.log(`el valor de y es: ${y}`)
console.log(`el valor de z es: ${z}`)
console.log(`el valor de a es: ${a}`)

separador()

let otroArray = [1,"dos",{id:1, nombre: "pepe"},4,5,6,7,8,9,10]

//const [indice0 , indice1, indice2 ] = otroArray

const indice0 = otroArray[0]
const indice1 = otroArray[1]
const indice2 = otroArray[2]

console.log(`el valor de indice0 es: ${indice0}`)
console.log(`el valor de indice1 es: ${indice1}`)
console.log(`el valor de indice2 es: ${indice2}`)

separador()

separadorSlash()

const miObjeto = {
    nombre: "Gustavo", 
    materia: "Backend",
    turno: "Noche",
    nota: 10
}

console.log(miObjeto)

let { nombre, turno, nota, otraPropiedad } = miObjeto

//Esto es el equivalente a lo que se realiza cuando hacemos destructuring

/* 
let nombre = miObjeto.nombre
let turno = miObjeto.turno
let nota = miObjeto.nota
let otraPropiedad = miObjeto.otraPropiedad 
*/

console.log(`valor de nombre: ${nombre}`)
console.log(`valor de turno: ${turno}`)
//console.log(`valor de notas: ${notas}`)
console.log(`valor de nota: ${nota}`)
console.log(`valor de otraPropiedad: ${otraPropiedad}`)


separadorSlash()
separador()

miObjeto.nuevoObjeto = {}

miObjeto.otraPropiedad = true

miObjeto.nombre = "Natalia"

console.log(miObjeto)

separador()

const pepe = "pepe!!!"
console.log(typeof pepe)

pepe.otroPepe = "otroPepe----"

console.log(typeof pepe)
console.log(pepe)