import { ProductEntity } from './Product.entity';

export interface IProductRepository {
  findById(id: string): Promise<ProductEntity | null>;
  findByClienteId(clienteId: string): Promise<ProductEntity[]>;
  save(product: ProductEntity): Promise<ProductEntity>;
  update(product: ProductEntity): Promise<ProductEntity>;
  delete(id: string): Promise<void>;
}
