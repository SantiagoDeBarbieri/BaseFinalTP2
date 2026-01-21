class Controller {
    constructor(service){
        this.service = service;
    }

  getAll = async (req, res) => {
    try {
        const data = await this.service.getAll();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


  getById = async (req, res) => {
    try {
        const item = await this.service.getById(req.params.id);
        res.status(200).json(item);
    } catch (error) {
        res.status(400).send(error.message);
    }
  }

  create = async (req, res) => {
    try {
        const item = await this.service.create(req.body);
        res.status(201).json(item);
    } catch (error) {
        res.status(400).send(error.message);
    }
  }

   update = async (req, res) => {
    try {
        const item = await this.service.update(req.params.id, req.body);
        res.status(200).json(item);
    } catch (error) {
        res.status(400).send(error.message);
    }
  }

   delete = async (req, res) => {
    try {
        await this.service.delete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(400).send(error.message);
    }
  }
}

export default Controller;