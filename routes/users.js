import { Router } from 'express';
import {
  register, login, loginSuccess, passwordPage,
  changePassword, changeEmail, deleteAccount, adminPage,
} from '../controllers/userController.js';
import { auth, checkPasswordChange, checkPassword, isAdmin } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login, checkPasswordChange, loginSuccess);
router.get('/change-password', passwordPage);
router.post('/change-password', auth, changePassword);
router.post('/change-email', auth, checkPasswordChange, checkPassword, changeEmail);
router.post('/delete-account', auth, checkPasswordChange, checkPassword, deleteAccount);
router.get('/admin', auth, checkPasswordChange, isAdmin, adminPage);

export default router;
