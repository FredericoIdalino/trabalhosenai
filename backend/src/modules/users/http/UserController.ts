import { Response, NextFunction } from 'express';
import { AuthRequest } from '../../../shared/middlewares/authMiddleware';
import { PrismaUserRepository } from '../infrastructure/PrismaUserRepository';
import { CreateUserUseCase } from '../application/CreateUserUseCase';
import { UpdateUserUseCase } from '../application/UpdateUserUseCase';
import { DeleteUserUseCase } from '../application/DeleteUserUseCase';
import { ListUsersUseCase } from '../application/ListUsersUseCase';

export class UserController {
  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaUserRepository();
      const users = await new ListUsersUseCase(repo).execute();
      res.json(users.map((u) => u.toJSON()));
    } catch (err) { next(err); }
  }

  async getOne(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaUserRepository();
      const users = await new ListUsersUseCase(repo).execute();
      const user = users.find((u) => u.id === req.params.id);
      if (!user) { res.status(404).json({ error: 'Usuário não encontrado' }); return; }
      res.json(user.toJSON());
    } catch (err) { next(err); }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaUserRepository();
      const user = await new CreateUserUseCase(repo).execute(req.body);
      res.status(201).json(user.toJSON());
    } catch (err) { next(err); }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaUserRepository();
      const user = await new UpdateUserUseCase(repo).execute(req.params.id, req.body);
      res.json(user.toJSON());
    } catch (err) { next(err); }
  }

  async remove(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaUserRepository();
      await new DeleteUserUseCase(repo).execute(req.params.id);
      res.status(204).send();
    } catch (err) { next(err); }
  }
}
