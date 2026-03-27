import { IUserRepository } from '../domain/IUserRepository';
import { AppError } from '../../../shared/errors/AppError';

export class DeleteUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }
    await this.userRepository.delete(id);
  }
}
