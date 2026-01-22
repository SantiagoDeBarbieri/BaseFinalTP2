class SondaDao {
    constructor() {
        this.sondas = [];
       // this.ultimoId = 0;
    }

    getAll = async () => {
        return this.sondas;
    }

    getById = async (id) => {
        var mediciones = []
        this.sondas.forEach(sonda => {
            if (sonda.id === id) {
                mediciones.push(sonda);
            }
        });
        return mediciones;
    }

    create = async (nuevaSonda) => {
        this.sondas.push(nuevaSonda);
        return nuevaSonda;
    }

    update = async (nuevaSonda) => { // En desuso, no lo pide la consigna
        const sonda = this.getById(nuevaSonda.id);
        sonda.temperatura = nuevaSonda.temperatura;
        return sonda;
    }

    delete = async (id) => { // En desuso, no lo pide la consigna
        const posicion = this.obtenerPosicionEnArray(id);
        var eliminado = false;
        if (posicion !== -1) {
            this.sondas.splice(posicion, 1);
            eliminado = true;
        }
        return eliminado;
    }

    obtenerPosicionEnArray = (id) => {
        return this.sondas.findIndex(s => s.id === id);
    }

    // obtenerUltimoId = () => {
    //     return ++this.ultimoId;
    // }

    obtenerCantidadTotalMuestras = () => {
        return this.sondas.length;
    }
}
export default SondaDao;