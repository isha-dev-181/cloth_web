import { Router } from 'express';
import { createInquiry, getInquiries, updateInquiryStatus } from '../controllers/inquiryController.js';

const router = Router();

router.post('/', createInquiry);
router.get('/', getInquiries);
router.patch('/:id', updateInquiryStatus);

export default router;
