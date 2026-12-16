import { Router } from 'express';
import { login, updateEmail, deleteAccount, updateRole, refreshToken } from '../controllers/userController.js';
import { authenticateJWT, authorizeRole } from '../middleware/auth.js';

const router = Router();

router.post('/login', login);
router.put('/update-email', authenticateJWT, updateEmail);
router.delete('/delete-account', authenticateJWT, deleteAccount);
router.put('/update-role', authenticateJWT, authorizeRole('admin'), updateRole);
router.post('/refresh-token', authenticateJWT, refreshToken);

export default router;
