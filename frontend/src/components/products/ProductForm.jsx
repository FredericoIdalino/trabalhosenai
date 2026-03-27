import PropTypes from 'prop-types';
import { Form, Input, InputNumber, Modal, Button, Select, Divider, Typography } from 'antd';
import { useEffect } from 'react';
import DynamicForm from '../dynamic-form/DynamicForm';

export default function ProductForm({ open, onClose, onSubmit, initialData, clientes, customSchema }) {
  const [form] = Form.useForm();
  const isEdit = Boolean(initialData?.id);

  useEffect(() => {
    if (open) form.setFieldsValue(initialData ?? {});
  }, [open, initialData, form]);

  const handleFinish = (values) => {
    onSubmit(values);
    form.resetFields();
  };

  const handleDynamicSubmit = (customValues) => {
    form.validateFields().then((baseValues) => {
      onSubmit({ ...baseValues, customFields: customValues });
      form.resetFields();
    });
  };

  return (
    <Modal open={open} title={isEdit ? 'Editar Produto' : 'Novo Produto'} onCancel={onClose} footer={null} destroyOnClose width={600}>
      <Form form={form} layout="vertical" onFinish={handleFinish} style={{ marginTop: 16 }}>
        <Form.Item label="Nome" name="name" rules={[{ required: true, min: 2, message: 'Nome obrigatório' }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Descrição" name="description">
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item label="Preço" name="price" rules={[{ required: true, message: 'Preço obrigatório' }]}>
          <InputNumber min={0} step={0.01} style={{ width: '100%' }} prefix="R$" />
        </Form.Item>
        {clientes?.length > 0 && (
          <Form.Item label="Cliente" name="clienteId" rules={[{ required: true, message: 'Selecione um cliente' }]}>
            <Select
              options={(clientes ?? []).map((c) => ({ value: c.id, label: c.name }))}
              placeholder="Selecione..."
            />
          </Form.Item>
        )}

        {customSchema?.fields?.length > 0 && (
          <>
            <Divider>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                Campos Personalizados
              </Typography.Text>
            </Divider>
            <DynamicForm
              schema={customSchema}
              onSubmit={handleDynamicSubmit}
              initialValues={
                initialData?.customFields
                  ? (typeof initialData.customFields === 'string'
                      ? JSON.parse(initialData.customFields)
                      : initialData.customFields)
                  : {}
              }
              submitLabel="Salvar Produto"
            />
          </>
        )}

        {(!customSchema?.fields?.length) && (
          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Button onClick={onClose} style={{ marginRight: 8 }}>Cancelar</Button>
            <Button type="primary" htmlType="submit" style={{ background: '#001529' }}>Salvar</Button>
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
}

ProductForm.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialData: PropTypes.object,
  clientes: PropTypes.array,
  customSchema: PropTypes.object,
};
ProductForm.defaultProps = { initialData: null, clientes: [], customSchema: null };
