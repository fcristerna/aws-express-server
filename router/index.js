import express from 'express'
import fs from 'fs'
import Cotizacion from "../models/Cotizacion.js"
// definir el objeto router
const router = express.Router();

// leer alumnos.json

const datos = JSON.parse(fs.readFileSync('alumnos.json', 'utf-8'));

const partialsData = {
    titulo : [ "Home Page", "Listado Alumnos", "Nombre"],
    menu : [
        {texto: "API Alumnos", url:"/api/datos"},
        {texto: "Nombre ", url:"/nombre"},
        {texto: "Tabla ", url:"/tabla"}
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

});

router.get('/tabla', (req, res)=>{
    res.locals.partials.id = 4;
    const numero = req.query.tabla;
    res.render('tabla', {...partialsData, id:4, numero});
});

router.post('/tabla', (req, res)=>{
    res.locals.partials.id = 4;

    const numero = req.body.tabla;

    res.render('tabla', { ...partialsData, id:4, numero });
});

router.get('/cotizacion', (req, res)=>{
    const cot = new Cotizacion("01", "ninguna",0,0,0);

    res.locals.partials.id = 5;
    res.render('cotizacion', {cotizacion:cot});
});

router.post('/cotizacion', (req, res)=>{
    res.locals.partials.id = 5;
    const {folio, descripcion, precio, porPagoInicial, plazos} = req.body
    const cot = new Cotizacion (
        folio,
        descripcion,
        parseInt(plazos),   
        parseFloat(porPagoInicial),     
        parseFloat(precio),

    )

    res.render('cotizacion', {cotizacion:cot});
});

// exportar el objeto router
export default router;

