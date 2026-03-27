import { IUserRepository } from '../../users/domain/IUserRepository';
import { PrismaUserRepository } from '../../users/infrastructure/PrismaUserRepository';

export class AuthRepository {
  static create(): IUserRepository {
    return new PrismaUserRepository();
  }
}
