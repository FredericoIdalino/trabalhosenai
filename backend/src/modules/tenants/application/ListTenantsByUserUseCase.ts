import { ITenantRepository } from '../domain/ITenantRepository';
import { TenantEntity } from '../domain/Tenant.entity';

export class ListTenantsByUserUseCase {
  constructor(private tenantRepository: ITenantRepository) {}

  async execute(userId: string): Promise<TenantEntity[]> {
    return this.tenantRepository.findByUserId(userId);
  }
}
