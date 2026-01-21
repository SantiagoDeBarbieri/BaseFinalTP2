class Service{
    constructor(dao){
        this.dao = dao;
    }

    getAll = async () => {
        return await this.dao.getAll();
    }

    getById = async (id) => {
        return await this.dao.getById(id);
    }

    create = async (item) => {
        return await this.dao.create(item);
    }

    update = async (id, item) => {
        return await this.dao.update(id, item);
    }

    delete = async (id) => {
        return await this.dao.delete(id);
    }
}

export default Service;