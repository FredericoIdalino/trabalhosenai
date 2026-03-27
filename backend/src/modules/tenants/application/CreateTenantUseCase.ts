import { v4 as uuid } from 'uuid';
import { CreateTenantDTO } from './dtos/CreateTenantDTO';
import { ITenantRepository } from '../domain/ITenantRepository';
import { TenantEntity } from '../domain/Tenant.entity';

export class CreateTenantUseCase {
  constructor(private tenantRepository: ITenantRepository) {}

  async execute(dto: CreateTenantDTO, userId: string): Promise<TenantEntity> {
    const now = new Date();
    const tenant = new TenantEntity({
      id: uuid(),
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      document: dto.document,
      userId,
      productFormSchema: dto.productFormSchema
        ? JSON.stringify(dto.productFormSchema)
        : null,
      createdAt: now,
      updatedAt: now,
    });
    return this.tenantRepository.save(tenant);
  }
}
