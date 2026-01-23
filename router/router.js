import {Router} from 'express';
import controller from '../container/container.js';

const router = Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.registrar);




export default router;