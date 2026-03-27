import { Request, Response, NextFunction } from 'express';
import { PrismaProductRepository } from '../infrastructure/PrismaProductRepository';
import { CreateProductUseCase } from '../application/CreateProductUseCase';
import { UpdateProductUseCase } from '../application/UpdateProductUseCase';
import { DeleteProductUseCase } from '../application/DeleteProductUseCase';
import { ListProductsByClientUseCase } from '../application/ListProductsByClientUseCase';

export class ProductController {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaProductRepository();
      const products = await new ListProductsByClientUseCase(repo).execute(req.query.clienteId as string ?? '');
      res.json(products.map((p) => p.toJSON()));
    } catch (err) { next(err); }
  }

  async getOne(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaProductRepository();
      const product = await repo.findById(req.params.id);
      if (!product) { res.status(404).json({ error: 'Produto não encontrado' }); return; }
      res.json(product.toJSON());
    } catch (err) { next(err); }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaProductRepository();
      const product = await new CreateProductUseCase(repo).execute(req.body);
      res.status(201).json(product.toJSON());
    } catch (err) { next(err); }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaProductRepository();
      const product = await new UpdateProductUseCase(repo).execute(req.params.id, req.body);
      res.json(product.toJSON());
    } catch (err) { next(err); }
  }

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo = new PrismaProductRepository();
      await new DeleteProductUseCase(repo).execute(req.params.id);
      res.status(204).send();
    } catch (err) { next(err); }
  }
}
