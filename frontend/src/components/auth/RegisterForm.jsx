import { Form, Input, Button, Alert } from 'antd';

export default function RegisterForm({ onSubmit, loading = false, error = null }) {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    onSubmit(values.name, values.email, values.password);
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} style={{ width: '100%' }}>
      {error && (
        <Form.Item>
          <Alert type="error" message={error} showIcon />
        </Form.Item>
      )}
      <Form.Item
        label="Nome"
        name="name"
        rules={[{ required: true, min: 2, message: 'Nome obrigatório (mín. 2 caracteres)' }]}
      >
        <Input placeholder="Seu nome completo" size="large" />
      </Form.Item>
      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, type: 'email', message: 'Email inválido' }]}
      >
        <Input placeholder="seu@email.com" size="large" />
      </Form.Item>
      <Form.Item
        label="Senha"
        name="password"
        rules={[{ required: true, min: 6, message: 'Mínimo 6 caracteres' }]}
      >
        <Input.Password placeholder="••••••" size="large" />
      </Form.Item>
      <Form.Item
        label="Confirmar Senha"
        name="confirm"
        dependencies={['password']}
        rules={[
          { required: true, message: 'Confirme a senha' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) return Promise.resolve();
              return Promise.reject(new Error('As senhas não coincidem'));
            },
          }),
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
          Cadastrar
        </Button>
      </Form.Item>
    </Form>
  );
}

