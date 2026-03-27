import { v4 as uuid } from 'uuid';
import { CreateProductDTO } from './dtos/CreateProductDTO';
import { IProductRepository } from '../domain/IProductRepository';
import { ProductEntity } from '../domain/Product.entity';

export class CreateProductUseCase {
  constructor(private productRepository: IProductRepository) {}

  async execute(dto: CreateProductDTO): Promise<ProductEntity> {
    const now = new Date();
    const product = new ProductEntity({
      id: uuid(),
      name: dto.name,
      description: dto.description,
      price: dto.price,
      clienteId: dto.clienteId,
      createdAt: now,
      updatedAt: now,
    });
    return this.productRepository.save(product);
  }
}
