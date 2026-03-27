import { ForgotPasswordDTO } from './dtos/ForgotPasswordDTO';
import { IUserRepository } from '../../users/domain/IUserRepository';
import { AppError } from '../../../shared/errors/AppError';

export class ForgotPasswordUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(dto: ForgotPasswordDTO): Promise<{ message: string }> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new AppError('Email não encontrado', 404);
    }
    // In production: send reset email here
    return { message: 'Email de recuperação enviado com sucesso' };
  }
}
