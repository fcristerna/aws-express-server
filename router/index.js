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

    res.locals.partials.id=0;
    res.render('index');
})

router.get('/api/datos', (req, res)=>{

    res.locals.partials.id=1;
    res.render('listado', {datos});
})

router.get('/nombre', (req, res)=>{

    res.locals.partials.id=2;
    let nombre = {"nombre": "Fernando Cristerna"};
    res.render('nombre', nombre);
});

router.get('/registro', (req, res)=>{
    res.render('registro', {mensaje:""
        
    });

});

router.post('/registro', (req, res)=>{
    // estructurado
    // const user = req.body.user;

    // destructurado
    const {name,user,pass,rpass} = req.body;
    let mensaje = "";
    if(pass!==rpass) mensaje = "No coincide contraseña";
    else mensaje = "Se registró con éxito";
    res.render('registro',{mensaje});

})

// exportar el objeto router
export default router;

