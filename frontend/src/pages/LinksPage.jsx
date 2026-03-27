import { useState } from 'react';
import { Select, Typography } from 'antd';
import LinkManager from '../components/links/LinkManager';
import { useUsers } from '../hooks/useUsers';

export default function LinksPage() {
  const { users } = useUsers();
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div>
      <Typography.Title level={3} style={{ marginBottom: 16 }}>Links</Typography.Title>
      <Select
        placeholder="Selecione um usuário"
        style={{ width: 280, marginBottom: 24 }}
        options={users.map((u) => ({ value: u.id, label: u.name }))}
        onChange={setSelectedUser}
        allowClear
      />
      {selectedUser ? (
        <LinkManager userId={selectedUser} />
      ) : (
        <p style={{ color: '#888' }}>Selecione um usuário para gerenciar seus links.</p>
      )}
    </div>
  );
}
