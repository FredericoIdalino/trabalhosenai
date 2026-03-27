import { UpdateTenantDTO } from './dtos/UpdateTenantDTO';
import { ITenantRepository } from '../domain/ITenantRepository';
import { TenantEntity } from '../domain/Tenant.entity';
import { AppError } from '../../../shared/errors/AppError';

export class UpdateTenantUseCase {
  constructor(private tenantRepository: ITenantRepository) {}

  async execute(id: string, dto: UpdateTenantDTO): Promise<TenantEntity> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) throw new AppError('Tenant não encontrado', 404);

    if (dto.name) tenant.name = dto.name;
    if (dto.email !== undefined) tenant.email = dto.email;
    if (dto.phone !== undefined) tenant.phone = dto.phone;
    if (dto.document !== undefined) tenant.document = dto.document;
    if (dto.productFormSchema) {
      tenant.productFormSchema = dto.productFormSchema as any;
    }
    tenant.updatedAt = new Date();

    return this.tenantRepository.update(tenant);
  }
}
