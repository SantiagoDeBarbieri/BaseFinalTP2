class SondaController {
    constructor(sondaService){
        this.sondaService = sondaService;
    }

  getAll = async (req, res) => {
    try {
        const data = await this.sondaService.getAll();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


  getById = async (req, res) => {
    try {
        const item = await this.sondaService.getById(req.params.id);
        res.status(200).json(item);
    } catch (error) {
        res.status(400).send(error.message);
    }
  }

  create = async (req, res) => {
    try {
        const item = await this.sondaService.create(req.body);
        res.status(201).json(item);
    } catch (error) {
        res.status(400).send(error.message);
    }
  }

   update = async (req, res) => { // En desuso, no lo pide la consigna
    try {
        const sonda = await this.sondaService.update(req.params.id, req.body.temperatura);
        res.status(200).json(sonda);
    } catch (error) {
        res.status(400).send(error.message);
    }
  }

   delete = async (req, res) => { // En desuso, no lo pide la consigna
    try {
        await this.sondaService.delete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(400).send(error.message);
    }
  }

  estadisticas = async (req, res) => {
    try {
        const estadisticas = await this.sondaService.estadisticas();
        res.status(200).json(estadisticas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
  }
}

export default SondaController;