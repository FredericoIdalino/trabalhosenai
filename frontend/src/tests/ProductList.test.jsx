import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductList from '../components/products/ProductList';

const products = [
  { id: '1', name: 'Produto A', price: 100, clienteId: 'c1', description: '' },
  { id: '2', name: 'Produto B', price: 200, clienteId: 'c2', description: '' },
];

describe('ProductList', () => {
  it('lista somente produtos do clienteId correto', () => {
    render(
      <ProductList
        products={products}
        clienteId="c1"
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />,
    );
    expect(screen.getByText('Produto A')).toBeInTheDocument();
    expect(screen.queryByText('Produto B')).not.toBeInTheDocument();
  });

  it('exibe mensagem vazia quando sem produtos', () => {
    render(
      <ProductList
        products={[]}
        clienteId="c99"
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />,
    );
    expect(screen.getByText(/nenhum produto encontrado/i)).toBeInTheDocument();
  });
});
