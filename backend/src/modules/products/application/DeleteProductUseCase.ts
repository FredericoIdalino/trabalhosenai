import { IProductRepository } from '../domain/IProductRepository';
import { AppError } from '../../../shared/errors/AppError';

export class DeleteProductUseCase {
  constructor(private productRepository: IProductRepository) {}

  async execute(id: string): Promise<void> {
    const product = await this.productRepository.findById(id);
    if (!product) throw new AppError('Produto não encontrado', 404);
    await this.productRepository.delete(id);
  }
}
