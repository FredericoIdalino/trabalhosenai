import { Request, Response, NextFunction } from 'express';
import { PrismaLinkRepository } from '../infrastructure/PrismaLinkRepository';
import { AddLinkUseCase } from '../application/AddLinkUseCase';
import { RemoveLinkUseCase } from '../application/RemoveLinkUseCase';
import { ListLinksByUserUseCase } from '../application/ListLinksByUserUseCase';

export class LinkController {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaLinkRepository();
      const links = await new ListLinksByUserUseCase(repo).execute(req.query.userId as string ?? '');
      res.json(links.map((l) => l.toJSON()));
    } catch (err) { next(err); }
  }

  async add(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaLinkRepository();
      const link = await new AddLinkUseCase(repo).execute(req.body);
      res.status(201).json(link.toJSON());
    } catch (err) { next(err); }
  }

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaLinkRepository();
      await new RemoveLinkUseCase(repo).execute(req.params.id);
      res.status(204).send();
    } catch (err) { next(err); }
  }
}
