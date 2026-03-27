import { IProductRepository } from '../domain/IProductRepository';
import { ProductEntity } from '../domain/Product.entity';

export class ListProductsByClientUseCase {
  constructor(private productRepository: IProductRepository) {}

  async execute(clienteId: string): Promise<ProductEntity[]> {
    return this.productRepository.findByClienteId(clienteId);
  }
}
