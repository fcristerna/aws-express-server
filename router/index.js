import express from 'express'
import fs from 'fs'
// definir el objeto router
const router = express.Router();

// leer alumnos.json
const datos = JSON.parse(fs.readFileSync('alumnos.json','utf-8'))

const nombre = "Fernando Cristerna Aramburo"
// peticiones
router.get('/', (req,res)=>{

    //enviar peticion

   res.send("<center><h1> Hola Mundo </h1> </center> <br> <hr>");
})

router.get('/api/datos', (req,res)=>{
    res.json(datos);
        //enviar peticion
    
    })


    
    router.get('/nombre', (req, res) => {
        res.send(`<center><h1>${nombre}</h1></center><br><hr>`);

      });
      

// exportar el objeto router
export default router;

