import express from 'express';
import http from 'http';
import router from './router/index.js';
import path from 'path';
import ejs from 'ejs';
import { fileURLToPath } from 'url';
import partialsData from './views/data/partialsdata.js';
import Cotizacion from "./models/Cotizacion.js"

// variables, objetos o constantes

const app = express();
const PUERTO = 5000;


// obtener ruta archivo app.js
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// establecer ruta estática para carpeta public
app.use(express.static(path.join(__dirname,'public')));

// usar motor de visitas 
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname,'views'));

app.use(express.json());
app.use(express.urlencoded({extended:true}))

// usar las variables globales
app.use((req, res, next)=>{
    // declarar variable global.
    res.locals.partials={...partialsData}
    next();

})

// usar el objeto router
app.use('/', router);


// Iniciar el servidor web
app.listen(PUERTO,()=>{

    console.log("Iniciar servidor...");

})
