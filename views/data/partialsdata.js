const partialsData = {
    titulo : [ "Home Page", "Listado Alumnos", "Nombre", "Registro Usuarios"],
    menu : [
        {texto: "API Alumnos", url:"/api/datos"},
        {texto: "Nombre ", url:"/nombre"},
        {texto: "Registro Usuarios", url: "/registro"},
        {texto: "Tabla ", url:"/tabla"},
        {texto: "Cotizacion ", url:"/cotizacion"}
    ],
    year : new Date().getFullYear(),
    autor : "Fernando Cristerna",
    id:0
};

export default partialsData;
