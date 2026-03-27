import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, Typography, message } from 'antd';
import RegisterForm from '../components/auth/RegisterForm';
import { authService } from '../services/authService';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      await authService.register(name, email, password);
      message.success('Conta criada! Faça login para continuar.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error ?? 'Erro ao criar conta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #001529 0%, #003a70 100%)',
      }}
    >
      <Card style={{ width: 460, borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Typography.Title level={2} style={{ margin: 0, color: '#001529' }}>
            Criar Conta
          </Typography.Title>
          <Typography.Text type="secondary">Preencha os dados para se cadastrar</Typography.Text>
        </div>
        <RegisterForm onSubmit={handleSubmit} loading={loading} error={error} />
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <Typography.Text type="secondary">Já tem conta? </Typography.Text>
          <Link to="/login">Entrar</Link>
        </div>
      </Card>
    </div>
  );
}
