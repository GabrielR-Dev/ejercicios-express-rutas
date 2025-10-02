const fs = require('node:fs')
const express = require('express')
const app = express()
const HOSTNAME = '127.0.0.1';
const PORT = 3000;

const { CONTENT_TYPE, TYPE_HTML, TYPE_JSON } = require('./src/const').constantes
const lenguajes = require('./src/lenguajes').infoLenguajes
//const lenguajes = require('./src/lenguajes')

const HOME = fs.readFileSync('./vistas/home.html')
const ABOUT = fs.readFileSync('./vistas/about.html')

app.listen(PORT, HOSTNAME, () => {
    console.log(`El servidor está corriendo en http://${HOSTNAME}:${PORT}/`);
})
/* 

app.get('/', (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_HTML)
    res.status(200)
    //res.send('<h1>Hola Mundo desde EXPRESSssssssss! - Clase Backend - HOME</h1>')
    res.send(HOME)
})

app.get('/about', (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_HTML)
    res.status(200).send(ABOUT)
})

app.get('/info', (req, res) => {
    res.send('<h1>Express - Clase Backend - INFO</h1>')
})

app.get('/api/lenguajes', (req, res) => {
    console.log(typeof lenguajes)
    res.setHeader(CONTENT_TYPE, TYPE_JSON)
    res.status(200)
    res.send(JSON.stringify(lenguajes))
})


app.get('/api/lenguajes/frontend', (req, res) => {
    console.log(typeof lenguajes)
    res.setHeader(CONTENT_TYPE, TYPE_JSON)
    res.status(200)
    res.send(JSON.stringify(lenguajes.frontend))
})

app.get('/api/lenguajes/frontend/:lenguaje/', (req, res) => {
    console.log(typeof lenguajes)
    let { lenguaje } = req.params
    
    console.log(`el valor que recibo en lenguaje es: ${lenguaje}`)
    res.setHeader(CONTENT_TYPE, TYPE_JSON)
    res.status(200)
    res.send(JSON.stringify(lenguajes.frontend))
})

app.get('/api/lenguajes/frontend/:lenguaje/:otroParam', (req, res) => {
    console.log(typeof lenguajes)
    let {lenguaje, otroParam } = req.params
    
    console.log(`el valor que recibo en lenguaje es: ${lenguaje} otroParam: ${otroParam}`)
    res.setHeader(CONTENT_TYPE, TYPE_JSON)
    res.status(200)
    res.send(JSON.stringify(lenguajes.frontend))
})

app.get('/api/lenguajes/backend', (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_JSON)
    res.status(200).send(JSON.stringify(lenguajes.backend))
})

app.get('/api/lenguajes/interpretados', (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_JSON)
    res.status(200).send(JSON.stringify(lenguajes.Interpretados))
})
*/





// Ejecicio 1

app.get("/api/lenguajes/backend/", (req, res) => {
    let lenguajesBackend = lenguajes.backend
    res.setHeader(CONTENT_TYPE, TYPE_JSON);
    res.status(200).send(JSON.stringify(lenguajesBackend))
})





// Ejecicio 2

/*app.get("/api/lenguajes/backend/:lenguaje", (req, res) => {
    let param = req.params.lenguaje
    let lenguaje = lenguajes.backend.find(l => l.nombre == param);
    res.setHeader(CONTENT_TYPE, TYPE_JSON);
    lenguaje != undefined ? (
        res.status(200).send(JSON.stringify(lenguaje))
    ) : (
        res.setHeader(CONTENT_TYPE, TYPE_HTML),
        res.status(404).send("El lenguaje no fue encontrado")
    );
})*/





// Ejecicio 3

/*app.get("/api/lenguajes/backend/:turno", (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_JSON);
    let param = req.params.turno;

    let turno = lenguajes.backend.find(t => t.turno == param);
    turno != undefined ? (
        res.status(200).send(JSON.stringify(turno))
    ) : (
        res.setHeader(CONTENT_TYPE, TYPE_HTML),
        res.status(404).send("El turno "+param+" para backend no fue encontrado")
    );
})*/





// Ejecicio 4


/*app.get("/api/lenguajes/frontend/:turno", (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_JSON);
    let param = req.params.turno;

    let turno = lenguajes.frontend.find(t => t.turno == param);
    turno != undefined ? (
        res.status(200).send(JSON.stringify(turno))
    ) : (
        res.setHeader(CONTENT_TYPE, TYPE_HTML),
        res.status(404).send("El turno "+param+" para frontend no fue encontrado")
    );
})*/



// Ejecicio 5

/*app.get("/api/lenguajes/backend/:alumnos", (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_JSON);
    let param = req.params.turno;

    let turno = lenguajes.backend.find(t => t.turno == param);
    turno != undefined ? (
        res.status(200).send(JSON.stringify(turno))
    ) : (
        res.setHeader(CONTENT_TYPE, TYPE_HTML),
        res.status(404).send("El turno "+param+" para backend no fue encontrado")
    );
})*/





// Ejecicio 6

app.get("/api/lenguajes/frontend/:cantidadAlumnos", (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_JSON);
    let param = req.params.cantidadAlumnos;

    let cantidadAlumnos = lenguajes.frontend.find(a => a.cantidadAlumnos == param);
    cantidadAlumnos != undefined ? (
        res.status(200).send(JSON.stringify(cantidadAlumnos))
    ) : (
        res.setHeader(CONTENT_TYPE, TYPE_HTML),
        res.status(404).send("No hay curso en frontend con " + param + " alumnos")
    );
})






// Ejecicio 7

app.get("/api/lenguajes/:cantidadAlumnos", (req, res) => {
    res.setHeader(CONTENT_TYPE, TYPE_JSON);
    let param = req.params.cantidadAlumnos;

    let cantidadAlumnosB = lenguajes.backend.filter(l => l.cantidadAlumnos == param);
    let cantidadAlumnosF = lenguajes.frontend.filter(l => l.cantidadAlumnos == param);
    let cantidadAlumnos = [...cantidadAlumnosB, ...cantidadAlumnosF];

    console.log(cantidadAlumnos)

    if (!cantidadAlumnos.length > 0) {
        res.setHeader(CONTENT_TYPE, TYPE_HTML);
        res.status(404).send("No hay curso con " + param + " alumnos");
    }

    res.status(200).send(JSON.stringify(cantidadAlumnos));

});