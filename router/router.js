import {Router} from 'express';
import controller from '../container/container.js';

const router = Router();

router.get('/stats', controller.estadisticas);

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update); // En desuso, no lo pide la consigna
router.delete('/:id', controller.delete); // En desuso, no lo pide la consigna




export default router;