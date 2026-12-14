import {Router} from 'express';
import { getAll, getMe, login, logout, register } from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import { validate } from '../validations/validate.js';
import { loginSchema, registerSchema } from '../validations/auth.validation.js';

const router = Router();

router.get('/getMe', authMiddleware, getMe);
router.get('/getAll', authMiddleware, getAll);
router.post('/logout', authMiddleware, logout);
router.post('/login', validate(loginSchema), login);
router.post('/register', validate(registerSchema), register);

export default router;