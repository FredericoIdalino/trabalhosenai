import { v4 as uuid } from 'uuid';
import { CreateUserDTO } from './dtos/CreateUserDTO';
import { IUserRepository } from '../domain/IUserRepository';
import { UserEntity } from '../domain/User.entity';
import { AppError } from '../../../shared/errors/AppError';

export class CreateUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(dto: CreateUserDTO): Promise<UserEntity> {
    const exists = await this.userRepository.findByEmail(dto.email);
    if (exists) {
      throw new AppError('Email já cadastrado', 409);
    }

    const hashed = await UserEntity.hashPassword(dto.password);
    const now = new Date();

    const user = new UserEntity({
      id: uuid(),
      name: dto.name,
      email: dto.email,
      password: hashed,
      avatar: dto.avatar,
      role: dto.role ?? 'cliente',
      createdAt: now,
      updatedAt: now,
    });

    return this.userRepository.save(user);
  }
}
