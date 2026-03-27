import PropTypes from 'prop-types';
import { Table, Button, Popconfirm, Tag, Space } from 'antd';
import UserAvatar from './UserAvatar';

export default function UserTable({ users, loading, onEdit, onDelete }) {
  const columns = [
    {
      title: 'Avatar',
      dataIndex: 'avatar',
      key: 'avatar',
      render: (avatar, record) => <UserAvatar avatar={avatar} name={record.name} />,
      width: 70,
    },
    {
      title: 'Nome',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role) => (
        <Tag color={role === 'admin' ? 'volcano' : 'geekblue'}>{role}</Tag>
      ),
    },
    {
      title: 'Ações',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button size="small" onClick={() => onEdit(record)}>Editar</Button>
          <Popconfirm title="Remover usuário?" onConfirm={() => onDelete(record.id)} okText="Sim" cancelText="Não">
            <Button size="small" danger>Remover</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={users}
      loading={loading}
      rowKey="id"
      pagination={{ pageSize: 10 }}
      style={{ marginTop: 16 }}
    />
  );
}

UserTable.propTypes = {
  users: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

UserTable.defaultProps = { loading: false };
