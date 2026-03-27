import jwt from 'jsonwebtoken';
import { LoginDTO } from './dtos/LoginDTO';
import { IUserRepository } from '../../users/domain/IUserRepository';
import { AppError } from '../../../shared/errors/AppError';
import { AuthEntity } from '../domain/Auth.entity';

export class LoginUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(dto: LoginDTO): Promise<AuthEntity> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new AppError('Credenciais inválidas', 401);
    }

    const valid = await user.validatePassword(dto.password);
    if (!valid) {
      throw new AppError('Credenciais inválidas', 401);
    }

    const secret = process.env.JWT_SECRET ?? 'secret';
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      secret,
      { expiresIn: '7d' },
    );

    return new AuthEntity(user.id, user.email, token);
  }
}
