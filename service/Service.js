import Vuelo from "../models/Vuelo.js";
class Service{
    constructor(dao){
        this.dao = dao;
    }

    idValido = (id) => {
        return /^[A-Za-z]{3}\d{3}$/.test(id);
    }

    coordenadaValida = (coord) => {
        return coord <= 100000;
    }

    alturaValida = (alt) => {
        return alt >= 0 && alt <= 50000;
    }

    calcularDistancia = (vuelo1, vuelo2) => {
        const xa1 = vuelo1.xa;
        const ya1 = vuelo1.ya;
        const za1 = vuelo1.za;
        const xa2 = vuelo2.xa;
        const ya2 = vuelo2.ya;
        const za2 = vuelo2.za;
        var distancia = Math.sqrt((xa1 - xa2) ** 2 + (ya1-ya2) ** 2 + (za1 - za2) ** 2);
        return distancia
    }

    comprobarDistancias = async (vueloRegistrado) => {
        var comprometidos = [];
        var vuelos = await this.getAll();
        vuelos.forEach(vuelo => {
            if(vuelo.id !== vueloRegistrado.id){
                var distancia = this.calcularDistancia(vueloRegistrado, vuelo);
                if(distancia < 500){
                    comprometidos.push(vuelo);
                }
            }
        });
        return comprometidos;
    }

    getAll = async () => {
        return await this.dao.getAll();
    }

    getById = async (id) => {
        return await this.dao.getById(id);
    }

    registrar = async (data) => {
        const {id, xa, ya, za} = data;
        if (!this.idValido(id)) {
            throw new Error('ID inválido. Debe tener el formato AAA000.');
        }
        if (!this.coordenadaValida(xa) || !this.coordenadaValida(ya) || !this.alturaValida(za)) {
            throw new Error('Coordenadas o altura inválidas.');
        }
        var vuelo = await this.getById(id);
        var resultado = null;
        if(!vuelo){
            vuelo = {
            id: id,
            xa: xa,
            ya: ya,
            za: za
            };
            resultado = await this.dao.registrar(vuelo);
            var comprometidos = await this.comprobarDistancias(vuelo);
            if(comprometidos.length > 0){
                console.log("Vuelos comprometidos detectados al registrar nuevo vuelo.");
                resultado = comprometidos;
            }
        }else{
            if (xa !== undefined) vuelo.xa = xa;
            if (ya !== undefined) vuelo.ya = ya;
            if (za !== undefined) vuelo.za = za;
            resultado = vuelo;
            var comprometidos = await this.comprobarDistancias(vuelo);
            if(comprometidos.length > 0){
                console.log("Vuelos comprometidos detectados al registrar nuevo vuelo.");
                resultado = comprometidos;
            }
        }
        return resultado;
    }

    
}

export default Service;