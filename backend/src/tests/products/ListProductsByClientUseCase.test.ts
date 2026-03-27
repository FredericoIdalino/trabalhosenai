import { ListProductsByClientUseCase } from '../../modules/products/application/ListProductsByClientUseCase';
import { IProductRepository } from '../../modules/products/domain/IProductRepository';
import { ProductEntity } from '../../modules/products/domain/Product.entity';

function makeProduct(clienteId: string): ProductEntity {
  return new ProductEntity({
    id: `prod-${Math.random()}`,
    name: 'Produto Teste',
    price: 99.9,
    clienteId,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
}

function makeRepo(products: ProductEntity[]): IProductRepository {
  return {
    findByClienteId: jest.fn().mockImplementation((id: string) =>
      Promise.resolve(products.filter((p) => p.clienteId === id)),
    ),
    findById: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  } as unknown as IProductRepository;
}

describe('ListProductsByClientUseCase', () => {
  it('retorna apenas produtos do clienteId informado', async () => {
    const p1 = makeProduct('client-1');
    const p2 = makeProduct('client-2');
    const repo = makeRepo([p1, p2]);
    const useCase = new ListProductsByClientUseCase(repo);
    const result = await useCase.execute('client-1');
    expect(result).toHaveLength(1);
    expect(result[0].clienteId).toBe('client-1');
  });

  it('retorna array vazio se cliente sem produtos', async () => {
    const repo = makeRepo([]);
    const useCase = new ListProductsByClientUseCase(repo);
    const result = await useCase.execute('client-99');
    expect(result).toHaveLength(0);
  });
});
