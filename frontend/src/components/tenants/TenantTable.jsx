import PropTypes from 'prop-types';
import { Table, Button, Popconfirm, Space, Tag, Tooltip } from 'antd';
import { BsBoxSeam } from 'react-icons/bs';

export default function TenantTable({ tenants, loading, onEdit, onDelete, onViewProducts }) {
  const columns = [
    {
      title: 'Nome',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name) => <strong>{name}</strong>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (v) => v ?? '—',
    },
    {
      title: 'Telefone',
      dataIndex: 'phone',
      key: 'phone',
      render: (v) => v ?? '—',
    },
    {
      title: 'Doc.',
      dataIndex: 'document',
      key: 'document',
      render: (v) => v ?? '—',
    },
    {
      title: 'Form. Produtos',
      dataIndex: 'productFormSchema',
      key: 'schema',
      render: (schema) => {
        const count = schema?.fields?.length ?? 0;
        return count > 0
          ? <Tag color="purple">{count} campo{count !== 1 ? 's' : ''}</Tag>
          : <Tag color="default">Padrão</Tag>;
      },
    },
    {
      title: 'Ações',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Tooltip title="Ver Produtos">
            <Button size="small" icon={<BsBoxSeam />} onClick={() => onViewProducts(record)} />
          </Tooltip>
          <Button size="small" onClick={() => onEdit(record)}>Editar</Button>
          <Popconfirm title="Remover cliente?" onConfirm={() => onDelete(record.id)} okText="Sim" cancelText="Não">
            <Button size="small" danger>Remover</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={tenants}
      loading={loading}
      rowKey="id"
      pagination={{ pageSize: 10 }}
      style={{ marginTop: 16 }}
    />
  );
}

TenantTable.propTypes = {
  tenants: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onViewProducts: PropTypes.func.isRequired,
};
TenantTable.defaultProps = { loading: false };
