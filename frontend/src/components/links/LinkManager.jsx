import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { List, Button, Input, Form, Popconfirm, Typography, Space, message } from 'antd';
import { HiOutlineLink } from 'react-icons/hi';
import api from '../../services/api';

export default function LinkManager({ userId }) {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const load = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const { data } = await api.get('/links', { params: { userId } });
      setLinks(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [userId]);

  const handleAdd = async (values) => {
    try {
      await api.post('/links', { ...values, userId });
      form.resetFields();
      await load();
    } catch (err) {
      message.error(err.response?.data?.error ?? 'Erro ao adicionar link');
    }
  };

  const handleRemove = async (id) => {
    await api.delete(`/links/${id}`);
    await load();
  };

  return (
    <div style={{ maxWidth: 600 }}>
      <Form form={form} layout="inline" onFinish={handleAdd} style={{ marginBottom: 16 }}>
        <Form.Item name="title" rules={[{ required: true, message: 'Título obrigatório' }]}>
          <Input placeholder="Título" />
        </Form.Item>
        <Form.Item name="url" rules={[{ required: true, type: 'url', message: 'URL inválida' }]}>
          <Input placeholder="https://..." style={{ width: 220 }} />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ background: '#001529' }}>Adicionar</Button>
        </Form.Item>
      </Form>

      <List
        loading={loading}
        dataSource={links}
        locale={{ emptyText: 'Nenhum link cadastrado' }}
        renderItem={(link) => (
          <List.Item
            style={{ padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}
            actions={[
              <Popconfirm key="del" title="Remover link?" onConfirm={() => handleRemove(link.id)} okText="Sim" cancelText="Não">
                <Button size="small" danger>Remover</Button>
              </Popconfirm>,
            ]}
          >
            <Space>
              <HiOutlineLink style={{ color: '#001529', fontSize: 18 }} />
              <div>
                <Typography.Text strong>{link.title}</Typography.Text>
                <br />
                <Typography.Link href={link.url} target="_blank" style={{ fontSize: 12 }}>
                  {link.url}
                </Typography.Link>
              </div>
            </Space>
          </List.Item>
        )}
      />
    </div>
  );
}

LinkManager.propTypes = {
  userId: PropTypes.string.isRequired,
};
