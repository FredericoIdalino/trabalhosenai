import { LoginUseCase } from '../../modules/auth/application/LoginUseCase';
import { IUserRepository } from '../../modules/users/domain/IUserRepository';
import { UserEntity } from '../../modules/users/domain/User.entity';
import { AppError } from '../../shared/errors/AppError';
import bcrypt from 'bcryptjs';

process.env.JWT_SECRET = 'test_secret';

function makeUser(overrides = {}): UserEntity {
  return new UserEntity({
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
    password: bcrypt.hashSync('password123', 10),
    role: 'admin',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  });
}

function makeRepo(user: UserEntity | null): IUserRepository {
  return {
    findByEmail: jest.fn().mockResolvedValue(user),
    findById: jest.fn(),
    findAll: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  } as unknown as IUserRepository;
}

describe('LoginUseCase', () => {
  it('retorna token JWT com credenciais válidas', async () => {
    const user = makeUser();
    const repo = makeRepo(user);
    const useCase = new LoginUseCase(repo);
    const result = await useCase.execute({ email: 'test@example.com', password: 'password123' });
    expect(result.token).toBeDefined();
    expect(result.userId).toBe('1');
  });

  it('lança AppError 401 se email não encontrado', async () => {
    const repo = makeRepo(null);
    const useCase = new LoginUseCase(repo);
    await expect(
      useCase.execute({ email: 'notfound@example.com', password: 'password123' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('lança AppError 401 se senha incorreta', async () => {
    const user = makeUser();
    const repo = makeRepo(user);
    const useCase = new LoginUseCase(repo);
    await expect(
      useCase.execute({ email: 'test@example.com', password: 'wrongpassword' }),
    ).rejects.toBeInstanceOf(AppError);
  });
});
