import { UpdateProductDTO } from './dtos/UpdateProductDTO';
import { IProductRepository } from '../domain/IProductRepository';
import { ProductEntity } from '../domain/Product.entity';
import { AppError } from '../../../shared/errors/AppError';

export class UpdateProductUseCase {
  constructor(private productRepository: IProductRepository) {}

  async execute(id: string, dto: UpdateProductDTO): Promise<ProductEntity> {
    const product = await this.productRepository.findById(id);
    if (!product) throw new AppError('Produto não encontrado', 404);

    if (dto.name) product.name = dto.name;
    if (dto.description !== undefined) product.description = dto.description;
    if (dto.price !== undefined) product.price = dto.price;
    if (dto.clienteId) product.clienteId = dto.clienteId;
    product.updatedAt = new Date();

    return this.productRepository.update(product);
  }
}
