class Cotizacion {

    constructor(folio, descripcion, plazos, porPagoInicial, precio){
        this.folio = folio;
        this.descripcion = descripcion;
        this.plazos = plazos;
        this.porPagoInicial = porPagoInicial;
        this.precio = precio;
    }

    // metodos

    pagoInicial() {
        return this.precio * (this.porPagoInicial/100);
    }

    totalFin() {
        return this.precio - this.pagoInicial().toFixed(2);
    }

    pagoMensual() {
        return (this.totalFin() / this.plazos).toFixed(2);
    }
}

export default Cotizacion;
