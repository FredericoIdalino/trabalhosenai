import PropTypes from 'prop-types';
import { useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { RxDashboard } from 'react-icons/rx';
import { FiUsers } from 'react-icons/fi';
import { BsBoxSeam, BsBuildingsFill } from 'react-icons/bs';
import { HiOutlineLink } from 'react-icons/hi';

const { Sider } = Layout;

const menuItems = [
  { key: '/dashboard', label: 'Dashboard', icon: <RxDashboard /> },
  { key: '/tenants', label: 'Clientes', icon: <BsBuildingsFill /> },
  { key: '/users', label: 'Usuários', icon: <FiUsers /> },
  { key: '/products', label: 'Produtos', icon: <BsBoxSeam /> },
  { key: '/links', label: 'Links', icon: <HiOutlineLink /> },
];

export default function AppSider({ collapsed, onToggle }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onToggle}
      style={{ background: '#001529' }}
    >
      <div
        style={{
          height: 40,
          margin: '12px 16px',
          background: 'rgba(255,255,255,0.15)',
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: 700,
          fontSize: collapsed ? 12 : 15,
          letterSpacing: collapsed ? 0 : 0.5,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        {collapsed ? 'GS' : 'GestãoSys'}
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems.map((item) => ({
          key: item.key,
          label: (
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {item.icon}
              {!collapsed && item.label}
            </span>
          ),
          onClick: () => navigate(item.key),
          style: { display: 'flex', alignItems: 'center' },
        }))}
      />
    </Sider>
  );
}

AppSider.propTypes = {
  collapsed: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};
