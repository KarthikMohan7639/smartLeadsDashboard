import { Router } from 'express';
import { createLead, getLeads, updateLead, deleteLead, exportLeads } from '../controllers/leadController';
import { authenticateJWT, authorizeRoles } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticateJWT);

router.post('/', authorizeRoles('Admin', 'Sales User'), createLead);
router.get('/', authorizeRoles('Admin', 'Sales User'), getLeads);
router.put('/:id', authorizeRoles('Admin', 'Sales User'), updateLead);
router.delete('/:id', authorizeRoles('Admin'), deleteLead);
router.get('/export', authorizeRoles('Admin', 'Sales User'), exportLeads);

export default router;
