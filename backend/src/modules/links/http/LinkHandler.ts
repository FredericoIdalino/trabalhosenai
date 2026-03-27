import { Router } from 'express';
import { LinkController } from './LinkController';
import { authMiddleware } from '../../../shared/middlewares/authMiddleware';
import { validateDTO } from '../../../shared/middlewares/validateDTO';
import { AddLinkDTO } from '../application/dtos/AddLinkDTO';

const router = Router();
const ctrl = new LinkController();

router.get('/', authMiddleware, (req, res, next) => ctrl.list(req, res, next));
router.post('/', authMiddleware, validateDTO(AddLinkDTO), (req, res, next) => ctrl.add(req, res, next));
router.delete('/:id', authMiddleware, (req, res, next) => ctrl.remove(req, res, next));

export { router as LinkHandler };
