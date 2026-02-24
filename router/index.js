import express from 'express'
import fs from 'fs'
// definir el objeto router
const router = express.Router();

// leer alumnos.json

const datos = JSON.parse(fs.readFileSync('alumnos.json', 'utf-8'));

const partialsData = {
    titulo : [ "Home Page", "Listado Alumnos", "Nombre"],
    menu : [
        {texto: "API Alumnos", url:"/api/datos"},
        {texto: "Nombre ", url:"/nombre"}
    ],
    year : new Date().getFullYear(),
    autor : "Fernando Cristerna"
}


const nombre = "Fernando Cristerna Aramburo"
// peticiones
router.get('/', (req, res)=>{

    const id = {id:0}
    res.render('index', {...partialsData,...id});
})

router.get('/', (req, res)=>{

    const id = {id:1}
    res.render('index', {...partialsData,...id});
})

router.get('/api/datos', (req, res)=>{

    const id = {id:2}
    res.render('listado', {...partialsData,datos,...id});
})

router.get('/nombre', (req, res)=>{

    const id = {id:3}
    let nombre = {"nombre": "Luis Fernando Cristerna Aramburo"}
    res.render('nombre', {...partialsData, ...nombre, ...id});
})


      

// exportar el objeto router
export default router;

