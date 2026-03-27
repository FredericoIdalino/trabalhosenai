import PropTypes from 'prop-types';
import { useState } from 'react';
import { Form, Input, Button, Alert } from 'antd';
import { authService } from '../../services/authService';

export default function ForgotPasswordForm({ onBack }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [form] = Form.useForm();

  const handleFinish = async (values) => {
    setLoading(true);
    setError(null);
    try {
      await authService.forgotPassword(values.email);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error ?? 'Erro ao enviar email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} style={{ width: '100%' }}>
      {success && (
        <Form.Item>
          <Alert type="success" message="Email de recuperação enviado com sucesso!" showIcon />
        </Form.Item>
      )}
      {error && (
        <Form.Item>
          <Alert type="error" message={error} showIcon />
        </Form.Item>
      )}
      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: 'Email é obrigatório' },
          { type: 'email', message: 'Email inválido' },
        ]}
      >
        <Input placeholder="seu@email.com" size="large" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block size="large" style={{ background: '#001529' }}>
          Enviar
        </Button>
      </Form.Item>
      <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
        <Button type="link" onClick={onBack}>← Voltar ao login</Button>
      </Form.Item>
    </Form>
  );
}

ForgotPasswordForm.propTypes = {
  onBack: PropTypes.func.isRequired,
};
