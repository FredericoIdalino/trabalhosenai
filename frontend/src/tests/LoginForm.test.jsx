import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginForm from '../components/auth/LoginForm';

describe('LoginForm', () => {
  it('renderiza campos email e senha', () => {
    render(<LoginForm onSubmit={vi.fn()} />);
    expect(screen.getByPlaceholderText('seu@email.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('••••••')).toBeInTheDocument();
  });

  it('exibe erros se campos vazios ao submeter', async () => {
    render(<LoginForm onSubmit={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /entrar/i }));
    await waitFor(() => {
      expect(screen.getByText(/email é obrigatório/i)).toBeInTheDocument();
    });
  });

  it('exibe erro se email com formato inválido', async () => {
    render(<LoginForm onSubmit={vi.fn()} />);
    fireEvent.change(screen.getByPlaceholderText('seu@email.com'), { target: { value: 'invalid' } });
    fireEvent.click(screen.getByRole('button', { name: /entrar/i }));
    await waitFor(() => {
      expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
    });
  });

  it('chama onSubmit com email e senha corretos', async () => {
    const onSubmit = vi.fn();
    render(<LoginForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByPlaceholderText('seu@email.com'), { target: { value: 'test@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('••••••'), { target: { value: 'senha123' } });
    fireEvent.click(screen.getByRole('button', { name: /entrar/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith('test@test.com', 'senha123'));
  });

  it('botão exibe loading durante submit', () => {
    render(<LoginForm onSubmit={vi.fn()} loading={true} />);
    const btn = screen.getByRole('button', { name: /entrar/i });
    // Ant Design com loading=true adiciona classe ant-btn-loading (não seta disabled)
    expect(btn.className).toMatch(/ant-btn-loading/);
  });
});
