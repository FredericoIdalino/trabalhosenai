import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { storage } from '../utils/storage';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.login(email, password);
      storage.setToken(data.token);
      storage.setUser({ userId: data.userId, email: data.email });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error ?? 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    storage.clear();
    navigate('/login');
  };

  return { login, logout, loading, error };
}
