import { TenantEntity } from './Tenant.entity';

export interface ITenantRepository {
  findById(id: string): Promise<TenantEntity | null>;
  findByUserId(userId: string): Promise<TenantEntity[]>;
  save(tenant: TenantEntity): Promise<TenantEntity>;
  update(tenant: TenantEntity): Promise<TenantEntity>;
  delete(id: string): Promise<void>;
}
