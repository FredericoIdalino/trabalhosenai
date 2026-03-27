import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { Layout, Avatar, Dropdown, Badge } from 'antd';
import { FiBell } from 'react-icons/fi';
import { storage } from '../../utils/storage';

const { Header } = Layout;

export default function AppHeader({ collapsed }) {
  const navigate = useNavigate();
  const user = storage.getUser();

  const handleLogout = () => {
    storage.clear();
    navigate('/login');
  };

  const menuItems = [
    { key: 'profile', label: 'Meu Perfil' },
    { type: 'divider' },
    { key: 'logout', label: 'Sair', danger: true, onClick: handleLogout },
  ];

  const initial = user?.email?.[0]?.toUpperCase() ?? 'U';

  return (
    <Header
      style={{
        background: '#fff',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <span style={{ fontWeight: 700, fontSize: 18, color: '#001529' }}>
        {collapsed ? '' : 'Painel Administrativo'}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <Badge count={0} showZero={false}>
          <FiBell style={{ fontSize: 20, cursor: 'pointer', color: '#666' }} />
        </Badge>
        <Dropdown menu={{ items: menuItems }} placement="bottomRight">
          <Avatar
            style={{ background: '#001529', cursor: 'pointer', fontWeight: 600 }}
          >
            {initial}
          </Avatar>
        </Dropdown>
      </div>
    </Header>
  );
}

AppHeader.propTypes = {
  collapsed: PropTypes.bool.isRequired,
};
