import prisma from '../../../infra/database/prisma';
import { IProductRepository } from '../domain/IProductRepository';
import { ProductEntity } from '../domain/Product.entity';

export class PrismaProductRepository implements IProductRepository {
  private map(data: {
    id: string; name: string; description: string | null;
    price: number; clienteId: string; createdAt: Date; updatedAt: Date;
  }): ProductEntity {
    return new ProductEntity({
      id: data.id, name: data.name, description: data.description,
      price: data.price, clienteId: data.clienteId,
      createdAt: data.createdAt, updatedAt: data.updatedAt,
    });
  }

  async findById(id: string): Promise<ProductEntity | null> {
    const row = await prisma.product.findUnique({ where: { id } });
    return row ? this.map(row) : null;
  }

  async findByClienteId(clienteId: string): Promise<ProductEntity[]> {
    const rows = await prisma.product.findMany({ where: { clienteId }, orderBy: { createdAt: 'desc' } });
    return rows.map((r) => this.map(r));
  }

  async save(product: ProductEntity): Promise<ProductEntity> {
    const row = await prisma.product.create({
      data: {
        id: product.id, name: product.name, description: product.description,
        price: product.price, clienteId: product.clienteId,
      },
    });
    return this.map(row);
  }

  async update(product: ProductEntity): Promise<ProductEntity> {
    const row = await prisma.product.update({
      where: { id: product.id },
      data: { name: product.name, description: product.description, price: product.price, clienteId: product.clienteId, updatedAt: product.updatedAt },
    });
    return this.map(row);
  }

  async delete(id: string): Promise<void> {
    await prisma.product.delete({ where: { id } });
  }
}
