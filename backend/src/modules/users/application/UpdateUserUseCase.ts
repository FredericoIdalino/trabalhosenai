import { UpdateUserDTO } from './dtos/UpdateUserDTO';
import { IUserRepository } from '../domain/IUserRepository';
import { UserEntity } from '../domain/User.entity';
import { AppError } from '../../../shared/errors/AppError';

export class UpdateUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(id: string, dto: UpdateUserDTO): Promise<UserEntity> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }

    if (dto.name) user.name = dto.name;
    if (dto.email) user.email = dto.email;
    if (dto.avatar !== undefined) user.avatar = dto.avatar;
    if (dto.role) user.role = dto.role;
    if (dto.password) {
      user.password = await UserEntity.hashPassword(dto.password);
    }

    user.updatedAt = new Date();
    return this.userRepository.update(user);
  }
}
