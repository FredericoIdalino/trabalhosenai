import { useState } from 'react';
import { Button, Typography, message } from 'antd';
import UserTable from '../components/users/UserTable';
import UserForm from '../components/users/UserForm';
import { useUsers } from '../hooks/useUsers';

export default function UsersPage() {
  const { users, loading, create, update, remove } = useUsers();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleEdit = (user) => { setEditing(user); setModalOpen(true); };
  const handleNew = () => { setEditing(null); setModalOpen(true); };
  const handleClose = () => { setModalOpen(false); setEditing(null); };

  const handleSubmit = async (values) => {
    try {
      if (editing?.id) {
        await update(editing.id, values);
        message.success('Usuário atualizado');
      } else {
        await create(values);
        message.success('Usuário criado');
      }
      handleClose();
    } catch {
      message.error('Erro ao salvar usuário');
    }
  };

  const handleDelete = async (id) => {
    try {
      await remove(id);
      message.success('Usuário removido');
    } catch {
      message.error('Erro ao remover usuário');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Typography.Title level={3} style={{ margin: 0 }}>Usuários</Typography.Title>
        <Button type="primary" onClick={handleNew} style={{ background: '#001529' }}>+ Novo Usuário</Button>
      </div>
      <UserTable users={users} loading={loading} onEdit={handleEdit} onDelete={handleDelete} />
      <UserForm open={modalOpen} onClose={handleClose} onSubmit={handleSubmit} initialData={editing} />
    </div>
  );
}
