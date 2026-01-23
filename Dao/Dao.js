class Dao {
    constructor() {
        this.vuelos = [];
    }

    getAll = async () => {
        return this.vuelos;
    }

    getById = async (id) => {
        const vuelo = this.vuelos.find(vuelo => vuelo.id === id);
        return vuelo;
    }

    registrar = async (vuelo) => {
        this.vuelos.push(vuelo);
        return vuelo;
    }

    obtenerPosicionEnArray = (id) => {
        return this.vuelos.findIndex(i => i.id === id);
    }


}
export default Dao;