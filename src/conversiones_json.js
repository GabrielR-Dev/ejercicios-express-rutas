const lenguajes = require('./lenguajes').infoLenguajes

console.log(typeof lenguajes)

//De Objeto a Json
let jsonLenguajes = JSON.stringify(lenguajes)

console.log(typeof jsonLenguajes)
//console.log(jsonLenguajes)

//De a Json Objeto
let lenguajesObj = JSON.parse(jsonLenguajes)

console.log(typeof lenguajesObj)
console.log(lenguajesObj)
