import PropTypes from 'prop-types';
import { Form, Input, Select, Modal, Button } from 'antd';
import { useEffect } from 'react';

export default function UserForm({ open, onClose, onSubmit, initialData }) {
  const [form] = Form.useForm();
  const isEdit = Boolean(initialData?.id);

  useEffect(() => {
    if (open) {
      form.setFieldsValue(initialData ?? { role: 'cliente' });
    }
  }, [open, initialData, form]);

  const handleFinish = (values) => {
    onSubmit(values);
    form.resetFields();
  };

  return (
    <Modal
      open={open}
      title={isEdit ? 'Editar Usuário' : 'Novo Usuário'}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleFinish} style={{ marginTop: 16 }}>
        <Form.Item label="Nome" name="name" rules={[{ required: true, min: 2, message: 'Nome obrigatório (mín. 2 caracteres)' }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Email inválido' }]}>
          <Input />
        </Form.Item>
        {!isEdit && (
          <Form.Item label="Senha" name="password" rules={[{ required: true, min: 6, message: 'Mínimo 6 caracteres' }]}>
            <Input.Password />
          </Form.Item>
        )}
        <Form.Item label="Avatar (URL)" name="avatar">
          <Input placeholder="https://..." />
        </Form.Item>
        <Form.Item label="Role" name="role" rules={[{ required: true }]}>
          <Select options={[{ value: 'admin', label: 'Admin' }, { value: 'cliente', label: 'Cliente' }]} />
        </Form.Item>
        <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
          <Button onClick={onClose} style={{ marginRight: 8 }}>Cancelar</Button>
          <Button type="primary" htmlType="submit" style={{ background: '#001529' }}>Salvar</Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}

UserForm.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialData: PropTypes.object,
};

UserForm.defaultProps = {
  initialData: null,
};
