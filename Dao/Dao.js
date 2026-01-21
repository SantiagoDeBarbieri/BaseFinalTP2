class Dao {
    constructor() {
        this.items = [];
        this.ultimoId = 0;
    }

    getAll = async () => {
        return this.items;
    }

    getById = async (id) => {
        const item = this.items.find(i => i.id === id);
        return item;
    }

    create = async (item) => {
        const nuevoItem = {
            id: this.obtenerUltimoId(),
            ...item };

        this.items.push(nuevoItem);
        return nuevoItem;
    }

    update = async (id, data) => {
        const { name, surname } = data; // extraigo datos de ejemplo
        const item = await this.getById(id);

        if (name) item.name = name;
        if (surname) item.surname = surname;

        return item;
    }

    delete = async (id) => {
        const item = await this.getById(id);
        const posicion = this.obtenerPosicionEnArray(id);
        var eliminado = false;
        if (posicion !== -1) {
            this.items.splice(posicion, 1);
            eliminado = true;
        }
        return eliminado;
    }

    obtenerPosicionEnArray = (id) => {
        return this.items.findIndex(i => i.id === id);
    }

    obtenerUltimoId = () => {
        return ++this.ultimoId;
    }
}
export default Dao;