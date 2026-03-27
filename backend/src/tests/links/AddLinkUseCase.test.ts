import { AddLinkUseCase } from '../../modules/links/application/AddLinkUseCase';
import { ILinkRepository } from '../../modules/links/domain/ILinkRepository';
import { LinkEntity } from '../../modules/links/domain/Link.entity';
import { AppError } from '../../shared/errors/AppError';

function makeRepo(): ILinkRepository {
  return {
    findById: jest.fn(),
    findByUserId: jest.fn(),
    save: jest.fn().mockImplementation((l: LinkEntity) => Promise.resolve(l)),
    delete: jest.fn(),
  } as unknown as ILinkRepository;
}

describe('AddLinkUseCase', () => {
  it('adiciona link ao usuário correto', async () => {
    const repo = makeRepo();
    const useCase = new AddLinkUseCase(repo);
    const dto = { title: 'Meu Site', url: 'https://example.com', userId: '550e8400-e29b-41d4-a716-446655440000' };
    const link = await useCase.execute(dto);
    expect(link.userId).toBe(dto.userId);
    expect(link.url).toBe(dto.url);
  });

  it('lança AppError 400 se URL inválida', async () => {
    const repo = makeRepo();
    const useCase = new AddLinkUseCase(repo);
    const dto = { title: 'Inválido', url: 'not-a-url', userId: '550e8400-e29b-41d4-a716-446655440000' };
    await expect(useCase.execute(dto)).rejects.toBeInstanceOf(AppError);
  });
});
