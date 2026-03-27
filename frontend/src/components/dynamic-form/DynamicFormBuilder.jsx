import PropTypes from 'prop-types';
import { useState } from 'react';
import {
  Card, Button, Input, Select, Switch, Space, Typography,
  Divider, Popconfirm, Tag, Tooltip, Row, Col,
} from 'antd';
import { FiPlus, FiTrash2, FiEye } from 'react-icons/fi';
import { MdDragIndicator } from 'react-icons/md';
import DynamicForm from './DynamicForm';

const FIELD_TYPES = [
  { value: 'text', label: 'Texto' },
  { value: 'email', label: 'Email' },
  { value: 'password', label: 'Senha' },
  { value: 'number', label: 'Número' },
  { value: 'textarea', label: 'Área de Texto' },
  { value: 'select', label: 'Seleção Única' },
  { value: 'multiselect', label: 'Seleção Múltipla' },
  { value: 'boolean', label: 'Sim/Não (Toggle)' },
  { value: 'date', label: 'Data' },
  { value: 'datetime', label: 'Data e Hora' },
  { value: 'slider', label: 'Slider' },
  { value: 'color', label: 'Cor' },
  { value: 'url', label: 'URL' },
  { value: 'phone', label: 'Telefone' },
];

function FieldEditor({ field, index, onChange, onRemove }) {
  const update = (key, value) => onChange(index, { ...field, [key]: value });
  const hasOptions = field.type === 'select' || field.type === 'multiselect';

  return (
    <Card
      size="small"
      style={{ marginBottom: 12, border: '1px solid #d9d9d9', borderRadius: 8 }}
      title={
        <Space>
          <MdDragIndicator style={{ color: '#bbb', cursor: 'grab' }} />
          <Tag color="blue">{field.type}</Tag>
          <Typography.Text strong>{field.label || '(sem nome)'}</Typography.Text>
        </Space>
      }
      extra={
        <Popconfirm title="Remover campo?" onConfirm={() => onRemove(index)} okText="Sim" cancelText="Não">
          <Button size="small" danger icon={<FiTrash2 />} />
        </Popconfirm>
      }
    >
      <Row gutter={[12, 8]}>
        <Col span={12}>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>Nome do campo *</Typography.Text>
          <Input
            value={field.name}
            onChange={(e) => update('name', e.target.value.replace(/\s/g, '_').toLowerCase())}
            placeholder="nome_campo"
            style={{ marginTop: 4 }}
          />
        </Col>
        <Col span={12}>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>Label (exibição) *</Typography.Text>
          <Input
            value={field.label}
            onChange={(e) => update('label', e.target.value)}
            placeholder="Nome do Campo"
            style={{ marginTop: 4 }}
          />
        </Col>
        <Col span={12}>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>Tipo</Typography.Text>
          <Select
            value={field.type}
            onChange={(v) => update('type', v)}
            options={FIELD_TYPES}
            style={{ width: '100%', marginTop: 4 }}
          />
        </Col>
        <Col span={12}>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>Placeholder</Typography.Text>
          <Input
            value={field.placeholder ?? ''}
            onChange={(e) => update('placeholder', e.target.value)}
            style={{ marginTop: 4 }}
          />
        </Col>
        <Col span={12}>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>Dica (tooltip)</Typography.Text>
          <Input
            value={field.tooltip ?? ''}
            onChange={(e) => update('tooltip', e.target.value)}
            style={{ marginTop: 4 }}
          />
        </Col>
        <Col span={4}>
          <Typography.Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Obrigatório</Typography.Text>
          <Switch checked={!!field.required} onChange={(v) => update('required', v)} style={{ marginTop: 8 }} />
        </Col>
        <Col span={4}>
          <Typography.Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Oculto</Typography.Text>
          <Switch checked={!!field.hidden} onChange={(v) => update('hidden', v)} style={{ marginTop: 8 }} />
        </Col>
        <Col span={4}>
          <Typography.Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Desabilitado</Typography.Text>
          <Switch checked={!!field.disabled} onChange={(v) => update('disabled', v)} style={{ marginTop: 8 }} />
        </Col>
        {(field.type === 'number' || field.type === 'slider') && (
          <>
            <Col span={8}>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>Mín</Typography.Text>
              <Input type="number" value={field.min ?? ''} onChange={(e) => update('min', Number(e.target.value))} style={{ marginTop: 4 }} />
            </Col>
            <Col span={8}>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>Máx</Typography.Text>
              <Input type="number" value={field.max ?? ''} onChange={(e) => update('max', Number(e.target.value))} style={{ marginTop: 4 }} />
            </Col>
            <Col span={8}>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>Passo</Typography.Text>
              <Input type="number" value={field.step ?? ''} onChange={(e) => update('step', Number(e.target.value))} style={{ marginTop: 4 }} />
            </Col>
          </>
        )}
        {hasOptions && (
          <Col span={24}>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              Opções (uma por linha: valor|Label)
            </Typography.Text>
            <Input.TextArea
              rows={3}
              style={{ marginTop: 4 }}
              value={(field.options ?? []).map((o) => `${o.value}|${o.label}`).join('\n')}
              onChange={(e) => {
                const opts = e.target.value.split('\n').filter(Boolean).map((line) => {
                  const [value, label] = line.split('|');
                  return { value: value?.trim() ?? '', label: label?.trim() ?? value?.trim() ?? '' };
                });
                update('options', opts);
              }}
              placeholder={'ativo|Ativo\ninativo|Inativo'}
            />
          </Col>
        )}
      </Row>
    </Card>
  );
}

FieldEditor.propTypes = {
  field: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default function DynamicFormBuilder({ value, onChange }) {
  const [preview, setPreview] = useState(false);
  const schema = value ?? { fields: [] };

  const addField = () => {
    const newField = {
      name: `campo_${Date.now()}`,
      label: 'Novo Campo',
      type: 'text',
      required: false,
      placeholder: '',
    };
    onChange({ fields: [...schema.fields, newField] });
  };

  const updateField = (index, updated) => {
    const fields = [...schema.fields];
    fields[index] = updated;
    onChange({ fields });
  };

  const removeField = (index) => {
    onChange({ fields: schema.fields.filter((_, i) => i !== index) });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Typography.Text strong>
          Campos do formulário ({schema.fields.length})
        </Typography.Text>
        <Space>
          <Tooltip title={preview ? 'Editar' : 'Visualizar formulário'}>
            <Button
              icon={<FiEye />}
              onClick={() => setPreview((p) => !p)}
              type={preview ? 'primary' : 'default'}
            >
              {preview ? 'Editar' : 'Preview'}
            </Button>
          </Tooltip>
          <Button icon={<FiPlus />} onClick={addField} type="dashed">
            Adicionar Campo
          </Button>
        </Space>
      </div>

      {preview ? (
        <Card style={{ background: '#fafafa', borderRadius: 8 }}>
          <Typography.Text type="secondary" style={{ display: 'block', marginBottom: 16, fontSize: 13 }}>
            Preview do formulário gerado:
          </Typography.Text>
          <DynamicForm schema={schema} onSubmit={() => {}} submitLabel="[Preview]" />
        </Card>
      ) : (
        <>
          {schema.fields.length === 0 && (
            <div style={{ textAlign: 'center', padding: '32px 0', color: '#aaa', border: '2px dashed #eee', borderRadius: 8 }}>
              <Typography.Text type="secondary">Nenhum campo adicionado. Clique em "Adicionar Campo".</Typography.Text>
            </div>
          )}
          {schema.fields.map((field, index) => (
            <FieldEditor
              key={field.name + index}
              field={field}
              index={index}
              onChange={updateField}
              onRemove={removeField}
            />
          ))}
        </>
      )}

      {schema.fields.length > 0 && !preview && (
        <>
          <Divider />
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            JSON do schema:
          </Typography.Text>
          <pre style={{
            background: '#1e1e1e', color: '#d4d4d4', padding: 12,
            borderRadius: 6, fontSize: 11, overflow: 'auto', maxHeight: 200, marginTop: 8,
          }}>
            {JSON.stringify(schema, null, 2)}
          </pre>
        </>
      )}
    </div>
  );
}

DynamicFormBuilder.propTypes = {
  value: PropTypes.object,
  onChange: PropTypes.func.isRequired,
};
DynamicFormBuilder.defaultProps = { value: null };
