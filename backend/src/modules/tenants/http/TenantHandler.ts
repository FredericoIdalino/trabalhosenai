import { Router } from 'express';
import { TenantController } from './TenantController';
import { authMiddleware } from '../../../shared/middlewares/authMiddleware';
import { validateDTO } from '../../../shared/middlewares/validateDTO';
import { CreateTenantDTO } from '../application/dtos/CreateTenantDTO';
import { UpdateTenantDTO } from '../application/dtos/UpdateTenantDTO';

const router = Router();
const ctrl = new TenantController();

router.get('/', authMiddleware, (req, res, next) => ctrl.list(req as any, res, next));
router.post('/', authMiddleware, validateDTO(CreateTenantDTO), (req, res, next) => ctrl.create(req as any, res, next));
router.put('/:id', authMiddleware, validateDTO(UpdateTenantDTO), (req, res, next) => ctrl.update(req as any, res, next));
router.delete('/:id', authMiddleware, (req, res, next) => ctrl.remove(req as any, res, next));

export { router as TenantHandler };
