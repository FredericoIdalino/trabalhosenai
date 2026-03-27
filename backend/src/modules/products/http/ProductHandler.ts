import { Router } from 'express';
import { ProductController } from './ProductController';
import { authMiddleware } from '../../../shared/middlewares/authMiddleware';
import { validateDTO } from '../../../shared/middlewares/validateDTO';
import { CreateProductDTO } from '../application/dtos/CreateProductDTO';
import { UpdateProductDTO } from '../application/dtos/UpdateProductDTO';

const router = Router();
const ctrl = new ProductController();

router.get('/', authMiddleware, (req, res, next) => ctrl.list(req, res, next));
router.get('/:id', authMiddleware, (req, res, next) => ctrl.getOne(req, res, next));
router.post('/', authMiddleware, validateDTO(CreateProductDTO), (req, res, next) => ctrl.create(req, res, next));
router.put('/:id', authMiddleware, validateDTO(UpdateProductDTO), (req, res, next) => ctrl.update(req, res, next));
router.delete('/:id', authMiddleware, (req, res, next) => ctrl.remove(req, res, next));

export { router as ProductHandler };
