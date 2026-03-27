import { IUserRepository } from '../../users/domain/IUserRepository';
import { UserEntity } from '../../users/domain/User.entity';
import { AppError } from '../../../shared/errors/AppError';
import { v4 as uuid } from 'uuid';

export interface RegisterDTO {
  name: string;
  email: string;
  password: string;
}

export class RegisterUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(dto: RegisterDTO): Promise<UserEntity> {
    const exists = await this.userRepository.findByEmail(dto.email);
    if (exists) throw new AppError('Email já cadastrado', 409);

    const hashed = await UserEntity.hashPassword(dto.password);
    const now = new Date();
    const user = new UserEntity({
      id: uuid(),
      name: dto.name,
      email: dto.email,
      password: hashed,
      role: 'cliente',
      createdAt: now,
      updatedAt: now,
    });
    return this.userRepository.save(user);
  }
}
