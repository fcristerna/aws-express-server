import express from 'express';
import http from 'http';
import router from './router/index.js';

// variables, objetos o constantes

const app = express();
const PUERTO = 3001;

// usar el objeto router
app.use('/', router);


// Iniciar el servidor web
app.listen(PUERTO, ()=>{

    console.log("Iniciar servidor...");

})

// peticion get
app.get('/',(req,res)=>{

    // enviar peticio

    res.send("<center><h1> Hola Mundo </h1> </center> <br> <hr>");
})

