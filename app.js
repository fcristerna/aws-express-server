import express from 'express';
import http from 'http';

// variables, objetos o constantes

const app = express();
const PUERTO = 3001;

// Iniciar el servidor web
app.listen(PUERTO, ()=>{

    console.log("Iniciar servidor...");

})

// peticion get
app.get('/',(req,res)=>{

    // enviar peticion

    res.send("<center><h1> Hola Mundo </h1> </center> <br> <hr>");
})