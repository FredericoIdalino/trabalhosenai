import { Form, Input, Button, Alert } from 'antd';

export default function LoginForm({ onSubmit, loading = false, error = null }) {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    onSubmit(values.email, values.password);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleFinish}
      style={{ width: '100%' }}
    >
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
      <Form.Item
        label="Senha"
        name="password"
        rules={[
          { required: true, message: 'Senha é obrigatória' },
          { min: 6, message: 'Mínimo 6 caracteres' },
        ]}
      >
        <Input.Password placeholder="••••••" size="large" />
      </Form.Item>
      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          block
          size="large"
          style={{ background: '#001529' }}
        >
          Entrar
        </Button>
      </Form.Item>
    </Form>
  );
}

