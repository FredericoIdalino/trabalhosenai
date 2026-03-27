import { ITenantRepository } from '../domain/ITenantRepository';
import { AppError } from '../../../shared/errors/AppError';

export class DeleteTenantUseCase {
  constructor(private tenantRepository: ITenantRepository) {}

  async execute(id: string): Promise<void> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) throw new AppError('Tenant não encontrado', 404);
    await this.tenantRepository.delete(id);
  }
}
