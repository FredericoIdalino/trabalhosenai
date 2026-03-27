import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm';
import * as authService from '../services/authService';

vi.mock('../services/authService', () => ({
  authService: { forgotPassword: vi.fn() },
}));

describe('ForgotPasswordForm', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('renderiza campo de email', () => {
    render(<ForgotPasswordForm onBack={vi.fn()} />);
    expect(screen.getByPlaceholderText('seu@email.com')).toBeInTheDocument();
  });

  it('exibe Alert de sucesso após envio bem-sucedido', async () => {
    authService.authService.forgotPassword.mockResolvedValueOnce({ message: 'ok' });
    render(<ForgotPasswordForm onBack={vi.fn()} />);
    fireEvent.change(screen.getByPlaceholderText('seu@email.com'), { target: { value: 'test@test.com' } });
    fireEvent.click(screen.getByRole('button', { name: /enviar/i }));
    await waitFor(() => {
      expect(screen.getByText(/email de recuperação enviado/i)).toBeInTheDocument();
    });
  });

  it('exibe erro se email inválido', async () => {
    render(<ForgotPasswordForm onBack={vi.fn()} />);
    fireEvent.change(screen.getByPlaceholderText('seu@email.com'), { target: { value: 'invalid' } });
    fireEvent.click(screen.getByRole('button', { name: /enviar/i }));
    await waitFor(() => {
      expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
    });
  });
});
