import PropTypes from 'prop-types';
import {
  Form, Input, InputNumber, Select, Switch, DatePicker,
  Slider, ColorPicker, Button, Tooltip, Typography,
} from 'antd';
import { HiOutlineInformationCircle } from 'react-icons/hi';

const { TextArea } = Input;

function FieldLabel({ label, tooltip }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {label}
      {tooltip && (
        <Tooltip title={tooltip}>
          <HiOutlineInformationCircle style={{ color: '#888', cursor: 'help' }} />
        </Tooltip>
      )}
    </span>
  );
}

FieldLabel.propTypes = { label: PropTypes.string.isRequired, tooltip: PropTypes.string };
FieldLabel.defaultProps = { tooltip: null };

function renderField(field) {
  const common = {
    placeholder: field.placeholder ?? field.label,
    disabled: field.disabled,
    style: { width: '100%' },
  };

  switch (field.type) {
    case 'email':
      return <Input {...common} type="email" />;
    case 'password':
      return <Input.Password {...common} />;
    case 'number':
      return (
        <InputNumber
          {...common}
          min={field.min}
          max={field.max}
          step={field.step ?? 1}
        />
      );
    case 'textarea':
      return <TextArea {...common} rows={field.rows ?? 4} />;
    case 'select':
      return (
        <Select
          placeholder={field.placeholder ?? `Selecione ${field.label}`}
          disabled={field.disabled}
          options={field.options ?? []}
          style={{ width: '100%' }}
        />
      );
    case 'multiselect':
      return (
        <Select
          mode="multiple"
          placeholder={field.placeholder ?? `Selecione ${field.label}`}
          disabled={field.disabled}
          options={field.options ?? []}
          style={{ width: '100%' }}
        />
      );
    case 'boolean':
      return <Switch disabled={field.disabled} />;
    case 'date':
      return <DatePicker style={{ width: '100%' }} disabled={field.disabled} />;
    case 'datetime':
      return <DatePicker showTime style={{ width: '100%' }} disabled={field.disabled} />;
    case 'slider':
      return (
        <Slider
          min={field.min ?? 0}
          max={field.max ?? 100}
          step={field.step ?? 1}
          disabled={field.disabled}
        />
      );
    case 'color':
      return <ColorPicker disabled={field.disabled} />;
    case 'url':
      return <Input {...common} type="url" prefix="🔗" />;
    case 'phone':
      return <Input {...common} type="tel" />;
    default:
      return <Input {...common} />;
  }
}

function buildRules(field) {
  const rules = [];
  if (field.required) rules.push({ required: true, message: `${field.label} é obrigatório` });
  if (field.type === 'email') rules.push({ type: 'email', message: 'Email inválido' });
  if (field.type === 'url') rules.push({ type: 'url', message: 'URL inválida' });
  if (field.minLength) rules.push({ min: field.minLength, message: `Mínimo ${field.minLength} caracteres` });
  if (field.maxLength) rules.push({ max: field.maxLength, message: `Máximo ${field.maxLength} caracteres` });
  return rules;
}

export default function DynamicForm({ schema, onSubmit, loading, initialValues, submitLabel }) {
  const [form] = Form.useForm();

  if (!schema?.fields?.length) {
    return (
      <Typography.Text type="secondary" style={{ display: 'block', padding: '16px 0' }}>
        Nenhum campo configurado para este formulário.
      </Typography.Text>
    );
  }

  const visibleFields = schema.fields.filter((f) => !f.hidden);

  const handleFinish = (values) => {
    onSubmit(values);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleFinish}
      initialValues={initialValues ?? {}}
    >
      {visibleFields.map((field) => (
        <Form.Item
          key={field.name}
          name={field.name}
          label={<FieldLabel label={field.label} tooltip={field.tooltip} />}
          rules={buildRules(field)}
          valuePropName={field.type === 'boolean' ? 'checked' : 'value'}
        >
          {renderField(field)}
        </Form.Item>
      ))}
      <Form.Item style={{ marginBottom: 0 }}>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          style={{ background: '#001529' }}
        >
          {submitLabel ?? 'Salvar'}
        </Button>
      </Form.Item>
    </Form>
  );
}

DynamicForm.propTypes = {
  schema: PropTypes.shape({ fields: PropTypes.array }),
  onSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  initialValues: PropTypes.object,
  submitLabel: PropTypes.string,
};
DynamicForm.defaultProps = { schema: null, loading: false, initialValues: null, submitLabel: 'Salvar' };
