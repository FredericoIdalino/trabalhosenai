import PropTypes from 'prop-types';
import { Form, Input, Modal, Button } from 'antd';
import { useEffect } from 'react';
import DynamicFormBuilder from '../dynamic-form/DynamicFormBuilder';

export default function TenantForm({ open, onClose, onSubmit, initialData }) {
  const [form] = Form.useForm();
  const isEdit = Boolean(initialData?.id);

  useEffect(() => {
    if (open) {
      form.setFieldsValue({
        name: initialData?.name ?? '',
        email: initialData?.email ?? '',
        phone: initialData?.phone ?? '',
        document: initialData?.document ?? '',
        productFormSchema: initialData?.productFormSchema ?? { fields: [] },
      });
    }
  }, [open, initialData, form]);

  const handleFinish = (values) => {
    onSubmit(values);
    form.resetFields();
  };

  return (
    <Modal
      open={open}
      title={isEdit ? 'Editar Cliente (Tenant)' : 'Novo Cliente (Tenant)'}
      onCancel={onClose}
      footer={null}
      width={720}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleFinish} style={{ marginTop: 16 }}>
        <Form.Item label="Nome" name="name" rules={[{ required: true, min: 2, message: 'Nome obrigatório' }]}>
          <Input placeholder="Nome do cliente" />
        </Form.Item>
        <Form.Item label="Email" name="email">
          <Input placeholder="email@cliente.com" />
        </Form.Item>
        <Form.Item label="Telefone" name="phone">
          <Input placeholder="(00) 00000-0000" />
        </Form.Item>
        <Form.Item label="CNPJ / CPF" name="document">
          <Input placeholder="00.000.000/0000-00" />
        </Form.Item>

        <Form.Item
          label="Formulário de Produtos"
          name="productFormSchema"
          tooltip="Defina os campos personalizados que aparecerão ao adicionar produtos para este cliente"
        >
          <DynamicFormBuilder />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
          <Button onClick={onClose} style={{ marginRight: 8 }}>Cancelar</Button>
          <Button type="primary" htmlType="submit" style={{ background: '#001529' }}>Salvar</Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}

TenantForm.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialData: PropTypes.object,
};
TenantForm.defaultProps = { initialData: null };
