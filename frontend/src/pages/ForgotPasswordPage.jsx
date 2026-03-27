import { useNavigate } from 'react-router-dom';
import { Card, Typography } from 'antd';
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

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
            Recuperar Senha
          </Typography.Title>
          <Typography.Text type="secondary">Informe seu email cadastrado</Typography.Text>
        </div>
        <ForgotPasswordForm onBack={() => navigate('/login')} />
      </Card>
    </div>
  );
}
