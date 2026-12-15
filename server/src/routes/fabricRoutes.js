import { Router } from 'express';
import { getCategories, getFabrics, getFabricById } from '../controllers/fabricController.js';

const router = Router();

router.get('/categories', getCategories);
router.get('/fabrics', getFabrics);
router.get('/fabrics/:id', getFabricById);

export default router;
