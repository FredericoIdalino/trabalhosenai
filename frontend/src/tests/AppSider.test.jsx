import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppSider from '../components/layout/AppSider';

describe('AppSider', () => {
  it('renderiza os 4 itens de menu', () => {
    render(
      <MemoryRouter>
        <AppSider collapsed={false} onToggle={vi.fn()} />
      </MemoryRouter>,
    );
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/usuários/i)).toBeInTheDocument();
    expect(screen.getByText(/produtos/i)).toBeInTheDocument();
    expect(screen.getByText(/links/i)).toBeInTheDocument();
  });

  it('colapsado não exibe texto do logo completo', () => {
    render(
      <MemoryRouter>
        <AppSider collapsed={true} onToggle={vi.fn()} />
      </MemoryRouter>,
    );
    expect(screen.queryByText('GestãoSys')).not.toBeInTheDocument();
    expect(screen.getByText('GS')).toBeInTheDocument();
  });
});
