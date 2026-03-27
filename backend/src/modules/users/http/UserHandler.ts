import { Router } from 'express';
import { UserController } from './UserController';
import { authMiddleware, adminMiddleware } from '../../../shared/middlewares/authMiddleware';
import { validateDTO } from '../../../shared/middlewares/validateDTO';
import { CreateUserDTO } from '../application/dtos/CreateUserDTO';
import { UpdateUserDTO } from '../application/dtos/UpdateUserDTO';

const router = Router();
const ctrl = new UserController();

router.get('/', authMiddleware, (req, res, next) => ctrl.list(req as any, res, next));
router.get('/:id', authMiddleware, (req, res, next) => ctrl.getOne(req as any, res, next));
router.post('/', authMiddleware, adminMiddleware, validateDTO(CreateUserDTO), (req, res, next) => ctrl.create(req as any, res, next));
router.put('/:id', authMiddleware, validateDTO(UpdateUserDTO), (req, res, next) => ctrl.update(req as any, res, next));
router.delete('/:id', authMiddleware, adminMiddleware, (req, res, next) => ctrl.remove(req as any, res, next));

export { router as UserHandler };
