import { Link } from 'react-router-dom';
import { Card, Typography } from 'antd';
import LoginForm from '../components/auth/LoginForm';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const { login, loading, error } = useAuth();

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
      <Card style={{ width: 420, borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Typography.Title level={2} style={{ margin: 0, color: '#001529' }}>
            GestãoSys
          </Typography.Title>
          <Typography.Text type="secondary">Faça login para continuar</Typography.Text>
        </div>
        <LoginForm onSubmit={login} loading={loading} error={error} />
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <Link to="/forgot-password">Esqueceu a senha?</Link>
          <span style={{ margin: '0 8px', color: '#ddd' }}>·</span>
          <Link to="/register">Criar conta</Link>
        </div>
      </Card>
    </div>
  );
}
