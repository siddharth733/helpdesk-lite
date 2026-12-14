import {Router} from 'express';
import { getMe, login, register } from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/getMe', authMiddleware, getMe);

router.post('/login', login);

router.post('/register', register);

export default router;