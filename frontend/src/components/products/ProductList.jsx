import PropTypes from 'prop-types';
import { Table, Button, Popconfirm, Space, Tag } from 'antd';

export default function ProductList({ products, loading, clienteId, onEdit, onDelete }) {
  const filtered = clienteId ? products.filter((p) => p.clienteId === clienteId) : products;

  const columns = [
    { title: 'Nome', dataIndex: 'name', key: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
    { title: 'Descrição', dataIndex: 'description', key: 'description', render: (v) => v ?? '—' },
    {
      title: 'Preço',
      dataIndex: 'price',
      key: 'price',
      render: (v) => (
        <Tag color="green">{Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Tag>
      ),
    },
    {
      title: 'Ações',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button size="small" onClick={() => onEdit(record)}>Editar</Button>
          <Popconfirm title="Remover produto?" onConfirm={() => onDelete(record.id)} okText="Sim" cancelText="Não">
            <Button size="small" danger>Remover</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (!filtered.length && !loading) {
    return <p style={{ color: '#888', textAlign: 'center', padding: 40 }}>Nenhum produto encontrado.</p>;
  }

  return (
    <Table
      columns={columns}
      dataSource={filtered}
      loading={loading}
      rowKey="id"
      pagination={{ pageSize: 10 }}
      style={{ marginTop: 16 }}
    />
  );
}

ProductList.propTypes = {
  products: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  clienteId: PropTypes.string,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

ProductList.defaultProps = { loading: false, clienteId: null };
