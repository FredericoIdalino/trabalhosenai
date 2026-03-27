import { CreateUserUseCase } from '../../modules/users/application/CreateUserUseCase';
import { IUserRepository } from '../../modules/users/domain/IUserRepository';
import { UserEntity } from '../../modules/users/domain/User.entity';
import { AppError } from '../../shared/errors/AppError';

function makeRepo(existingUser: UserEntity | null = null): IUserRepository {
  return {
    findByEmail: jest.fn().mockResolvedValue(existingUser),
    findById: jest.fn(),
    findAll: jest.fn(),
    save: jest.fn().mockImplementation((u: UserEntity) => Promise.resolve(u)),
    update: jest.fn(),
    delete: jest.fn(),
  } as unknown as IUserRepository;
}

describe('CreateUserUseCase', () => {
  const dto = { name: 'Novo User', email: 'novo@example.com', password: 'senha123', role: 'cliente' as const };

  it('cria usuário com hash de senha', async () => {
    const repo = makeRepo(null);
    const useCase = new CreateUserUseCase(repo);
    const user = await useCase.execute(dto);
    expect(user.email).toBe(dto.email);
    expect(user.password).not.toBe(dto.password);
  });

  it('lança AppError 409 se email já existir', async () => {
    const existing = new UserEntity({ id: '1', name: 'Existing', email: dto.email, password: 'hash', role: 'cliente', createdAt: new Date(), updatedAt: new Date() });
    const repo = makeRepo(existing);
    const useCase = new CreateUserUseCase(repo);
    await expect(useCase.execute(dto)).rejects.toBeInstanceOf(AppError);
  });

  it('nunca salva senha em plain text', async () => {
    const repo = makeRepo(null);
    const useCase = new CreateUserUseCase(repo);
    const user = await useCase.execute(dto);
    expect(user.password).not.toBe('senha123');
    expect(user.password.startsWith('$2')).toBe(true);
  });
});
