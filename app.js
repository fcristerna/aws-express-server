import express from 'express';
import http from 'http';
import router from './router/index.js';
import path from 'path';
import ejs from 'ejs';
import { fileURLToPath } from 'url';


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

// usar el objeto router
app.use('/', router);


// Iniciar el servidor web
app.listen(PUERTO,()=>{

    console.log("Iniciar servidor...");

})

// peticion get
app.get('/',(req,res)=>{

    // enviar peticio

    res.send("<center><h1> Hola Mundo </h1> </center> <br> <hr>");
})

