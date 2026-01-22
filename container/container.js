import SondaController from '../controller/SondaController.js';
import SondaService from '../service/SondaService.js';
import SondaDao from '../Dao/SondaDao.js';

const sondaDao = new SondaDao();
const sondaService = new SondaService(sondaDao);
const sondaController = new SondaController(sondaService);

export default sondaController;