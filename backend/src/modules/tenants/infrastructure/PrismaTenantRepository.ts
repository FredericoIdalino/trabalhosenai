import prisma from '../../../infra/database/prisma';
import { ITenantRepository } from '../domain/ITenantRepository';
import { TenantEntity } from '../domain/Tenant.entity';

type PrismaRow = {
  id: string; name: string; email: string | null; phone: string | null;
  document: string | null; userId: string; productFormSchema: string | null;
  createdAt: Date; updatedAt: Date;
};

export class PrismaTenantRepository implements ITenantRepository {
  private map(row: PrismaRow): TenantEntity {
    return new TenantEntity(row);
  }

  async findById(id: string): Promise<TenantEntity | null> {
    const row = await prisma.tenant.findUnique({ where: { id } });
    return row ? this.map(row) : null;
  }

  async findByUserId(userId: string): Promise<TenantEntity[]> {
    const rows = await prisma.tenant.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    return rows.map((r) => this.map(r));
  }

  async save(tenant: TenantEntity): Promise<TenantEntity> {
    const row = await prisma.tenant.create({
      data: {
        id: tenant.id,
        name: tenant.name,
        email: tenant.email,
        phone: tenant.phone,
        document: tenant.document,
        userId: tenant.userId,
        productFormSchema: tenant.productFormSchema
          ? JSON.stringify(tenant.productFormSchema)
          : null,
      },
    });
    return this.map(row);
  }

  async update(tenant: TenantEntity): Promise<TenantEntity> {
    const row = await prisma.tenant.update({
      where: { id: tenant.id },
      data: {
        name: tenant.name,
        email: tenant.email,
        phone: tenant.phone,
        document: tenant.document,
        productFormSchema: tenant.productFormSchema
          ? JSON.stringify(tenant.productFormSchema)
          : null,
        updatedAt: tenant.updatedAt,
      },
    });
    return this.map(row);
  }

  async delete(id: string): Promise<void> {
    await prisma.tenant.delete({ where: { id } });
  }
}
