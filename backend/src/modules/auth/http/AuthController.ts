import { Request, Response, NextFunction } from 'express';
import { LoginUseCase } from '../application/LoginUseCase';
import { ForgotPasswordUseCase } from '../application/ForgotPasswordUseCase';
import { RegisterUseCase } from '../application/RegisterUseCase';
import { PrismaUserRepository } from '../../users/infrastructure/PrismaUserRepository';

export class AuthController {
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaUserRepository();
      const useCase = new LoginUseCase(repo);
      const result = await useCase.execute(req.body);
      res.json(result.toJSON());
    } catch (err) {
      next(err);
    }
  }

  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaUserRepository();
      const user = await new RegisterUseCase(repo).execute(req.body);
      res.status(201).json(user.toJSON());
    } catch (err) {
      next(err);
    }
  }

  async forgotPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaUserRepository();
      const useCase = new ForgotPasswordUseCase(repo);
      const result = await useCase.execute(req.body);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }
}
