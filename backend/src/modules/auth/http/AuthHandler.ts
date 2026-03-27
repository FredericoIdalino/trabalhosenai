import { Router } from 'express';
import { AuthController } from './AuthController';
import { validateDTO } from '../../../shared/middlewares/validateDTO';
import { LoginDTO } from '../application/dtos/LoginDTO';
import { ForgotPasswordDTO } from '../application/dtos/ForgotPasswordDTO';
import { z } from 'zod';

const RegisterDTO = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

const router = Router();
const ctrl = new AuthController();

router.post('/login', validateDTO(LoginDTO), (req, res, next) => ctrl.login(req, res, next));
router.post('/register', validateDTO(RegisterDTO), (req, res, next) => ctrl.register(req, res, next));
router.post('/forgot-password', validateDTO(ForgotPasswordDTO), (req, res, next) => ctrl.forgotPassword(req, res, next));

export { router as AuthHandler };
