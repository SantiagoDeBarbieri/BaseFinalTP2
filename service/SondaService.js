import Sonda from '../models/Sonda.js';

class SondaService{
    constructor(sondaDao){
        this.sondaDao = sondaDao;
    }

    temperaturaValida(temperatura) {
        return temperatura >= -20 && temperatura <= 100;
    }

    idValido(id) {
        return Number.isInteger(Number(id)) && Number(id) > 0 && Number(id) <= 5;
    }

    getAll = async () => {
        return await this.sondaDao.getAll();
    }

    getById = async (id) => {
        const idParseado = Number(id);
        if (!this.idValido(idParseado)) {
            throw new Error(`El id ${id} no es válido. Debe ser un número entero entre 1 y 5.`);
        }
        return await this.sondaDao.getById(idParseado);
    }

    create = async (data) => {
        if (!this.idValido(data.id)) {
            throw new Error(`El id ${data.id} no es válido. Debe ser un número entero entre 1 y 5.`);
        }
        if (!this.temperaturaValida(data.temperatura)) {
            throw new Error(`La temperatura ${data.temperatura} no es válida. Debe estar entre -20 y 100.`);
        }
        const nuevaSonda = new Sonda(data.id, data.temperatura);
        return await this.sondaDao.create(nuevaSonda);
    }

    update = async (id, temperatura) => { // En desuso, no lo pide la consigna
        const idParseado = Number(id);
        const sonda = await this.getById(idParseado);
        if (sonda && temperatura) sonda.temperatura = temperatura;
        return await this.sondaDao.update(sonda);
    }

    delete = async (id) => { // En desuso, no lo pide la consigna
        return await this.sondaDao.delete(id);
    }

    estadisticas = async () => {
        var estadisticas = {};
        const cantidadTotalMuestras = this.sondaDao.obtenerCantidadTotalMuestras();
        estadisticas.cantidadTotalMuestras = cantidadTotalMuestras;

        var temperaturaSondas = {};
        for (var id = 1; id <=5; id++) {
            const cantidad = await this.cantidadDeMedicionesPorSonda(id);
            const promedio = await this.promedioDeTemperaturasPorSonda(id);
            temperaturaSondas[id] = {
                cantidad: cantidad,
                promedio: promedio
            };
        }
        estadisticas.temperaturaSondas = temperaturaSondas;

        return estadisticas;
    }

    cantidadDeMedicionesPorSonda = async (id) => {
        const mediciones = await this.getById(id);
        return mediciones.length;
    }

    promedioDeTemperaturasPorSonda = async (id) => {
        const mediciones = await this.getById(id);
        var sumatoria = 0;
        mediciones.forEach(medicion => {
            sumatoria += medicion.temperatura;
        });
        const promedio = sumatoria / mediciones.length;
        return promedio;
    }
}

export default SondaService;