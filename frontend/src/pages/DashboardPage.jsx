import { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Typography, List, Tag, Divider, Progress } from 'antd';
import { FiUsers, FiTrendingUp } from 'react-icons/fi';
import { BsBoxSeam, BsBuildingsFill } from 'react-icons/bs';
import { HiOutlineLink } from 'react-icons/hi';
import { useUsers } from '../hooks/useUsers';
import { useTenants } from '../hooks/useTenants';
import api from '../services/api';

export default function DashboardPage() {
  const { users } = useUsers();
  const { tenants } = useTenants();
  const [totalProducts, setTotalProducts] = useState(0);
  const [recentUsers, setRecentUsers] = useState([]);

  useEffect(() => {
    api.get('/products', { params: { clienteId: '' } })
      .then(({ data }) => setTotalProducts(data.length))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setRecentUsers(users.slice(0, 5));
  }, [users]);

  const admins = users.filter((u) => u.role === 'admin').length;
  const clientes = users.filter((u) => u.role === 'cliente').length;

  const stats = [
    {
      title: 'Usuários',
      value: users.length,
      icon: <FiUsers style={{ fontSize: 32, color: '#4f46e5' }} />,
      bg: '#f0f0ff',
      border: '#c7d2fe',
      suffix: '',
    },
    {
      title: 'Clientes',
      value: tenants.length,
      icon: <BsBuildingsFill style={{ fontSize: 32, color: '#0891b2' }} />,
      bg: '#ecfeff',
      border: '#a5f3fc',
      suffix: '',
    },
    {
      title: 'Produtos',
      value: totalProducts,
      icon: <BsBoxSeam style={{ fontSize: 32, color: '#16a34a' }} />,
      bg: '#f0fdf4',
      border: '#bbf7d0',
      suffix: '',
    },
    {
      title: 'Crescimento',
      value: tenants.length > 0 ? Math.round((tenants.length / Math.max(users.length, 1)) * 100) : 0,
      icon: <FiTrendingUp style={{ fontSize: 32, color: '#ea580c' }} />,
      bg: '#fff7ed',
      border: '#fed7aa',
      suffix: '%',
    },
  ];

  return (
    <div>
      <Typography.Title level={3} style={{ marginBottom: 8 }}>Dashboard</Typography.Title>
      <Typography.Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
        Visão geral do sistema
      </Typography.Text>

      <Row gutter={[20, 20]}>
        {stats.map((s) => (
          <Col key={s.title} xs={24} sm={12} xl={6}>
            <Card
              style={{
                borderRadius: 12,
                background: s.bg,
                border: `1px solid ${s.border}`,
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Statistic
                  title={<span style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>{s.title}</span>}
                  value={s.value}
                  suffix={s.suffix}
                  valueStyle={{ fontSize: 32, fontWeight: 700 }}
                />
                <div style={{
                  background: 'rgba(255,255,255,0.7)',
                  borderRadius: 10,
                  padding: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {s.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card
            title={<span><FiUsers style={{ marginRight: 8 }} />Distribuição de Usuários</span>}
            style={{ borderRadius: 12 }}
          >
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <Typography.Text>Admins</Typography.Text>
                <Typography.Text strong>{admins}</Typography.Text>
              </div>
              <Progress
                percent={users.length ? Math.round((admins / users.length) * 100) : 0}
                strokeColor="#4f46e5"
                showInfo={false}
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <Typography.Text>Clientes</Typography.Text>
                <Typography.Text strong>{clientes}</Typography.Text>
              </div>
              <Progress
                percent={users.length ? Math.round((clientes / users.length) * 100) : 0}
                strokeColor="#0891b2"
                showInfo={false}
              />
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            title={<span><FiUsers style={{ marginRight: 8 }} />Usuários Recentes</span>}
            style={{ borderRadius: 12 }}
          >
            <List
              dataSource={recentUsers}
              locale={{ emptyText: 'Nenhum usuário' }}
              renderItem={(user) => (
                <List.Item style={{ padding: '8px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <Typography.Text strong>{user.name}</Typography.Text>
                    <Tag color={user.role === 'admin' ? 'volcano' : 'geekblue'}>{user.role}</Tag>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>

        <Col xs={24}>
          <Card
            title={<span><BsBuildingsFill style={{ marginRight: 8 }} />Últimos Clientes Cadastrados</span>}
            style={{ borderRadius: 12 }}
          >
            {tenants.length === 0 ? (
              <Typography.Text type="secondary">Nenhum cliente cadastrado.</Typography.Text>
            ) : (
              <Row gutter={[12, 12]}>
                {tenants.slice(0, 6).map((t) => (
                  <Col key={t.id} xs={24} sm={12} md={8}>
                    <Card size="small" style={{ background: '#f8fafc', borderRadius: 8 }}>
                      <Typography.Text strong>{t.name}</Typography.Text>
                      {t.email && (
                        <><br /><Typography.Text type="secondary" style={{ fontSize: 12 }}>{t.email}</Typography.Text></>
                      )}
                      <div style={{ marginTop: 6 }}>
                        {(t.productFormSchema?.fields?.length ?? 0) > 0 ? (
                          <Tag color="purple" style={{ fontSize: 11 }}>
                            {t.productFormSchema.fields.length} campos customizados
                          </Tag>
                        ) : (
                          <Tag color="default" style={{ fontSize: 11 }}>Form padrão</Tag>
                        )}
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
