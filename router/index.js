import express from 'express'
import fs from 'fs'
// definir el objeto router
const router = express.Router();

// leer alumnos.json
const datos = JSON.parse(fs.readFileSync('alumnos.json','utf-8'));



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


router.get('/api/datos', (req,res)=>{
    const datos = JSON.parse(fs.readFileSync('alumnos.json','utf-8'));
    res.json(datos);
})


    
    router.get('/nombre', (req, res) => {
        res.send(`<center><h1>${nombre}</h1></center><br><hr>`);

      });
      

// exportar el objeto router
export default router;

