import { Response, NextFunction } from 'express';
import { AuthRequest } from '../../../shared/middlewares/authMiddleware';
import { PrismaTenantRepository } from '../infrastructure/PrismaTenantRepository';
import { CreateTenantUseCase } from '../application/CreateTenantUseCase';
import { UpdateTenantUseCase } from '../application/UpdateTenantUseCase';
import { DeleteTenantUseCase } from '../application/DeleteTenantUseCase';
import { ListTenantsByUserUseCase } from '../application/ListTenantsByUserUseCase';

export class TenantController {
  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaTenantRepository();
      const tenants = await new ListTenantsByUserUseCase(repo).execute(req.userId!);
      res.json(tenants.map((t) => t.toJSON()));
    } catch (err) { next(err); }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaTenantRepository();
      const tenant = await new CreateTenantUseCase(repo).execute(req.body, req.userId!);
      res.status(201).json(tenant.toJSON());
    } catch (err) { next(err); }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaTenantRepository();
      const tenant = await new UpdateTenantUseCase(repo).execute(req.params.id, req.body);
      res.json(tenant.toJSON());
    } catch (err) { next(err); }
  }

  async remove(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaTenantRepository();
      await new DeleteTenantUseCase(repo).execute(req.params.id);
      res.status(204).send();
    } catch (err) { next(err); }
  }
}
