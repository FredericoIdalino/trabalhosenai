import PropTypes from 'prop-types';
import { Avatar } from 'antd';

function hashColor(name) {
  const colors = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae', '#87d068', '#108ee9'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export default function UserAvatar({ avatar, name, size }) {
  if (avatar) {
    return (
      <Avatar
        size={size}
        src={avatar}
        style={{ flexShrink: 0 }}
        alt={name}
      />
    );
  }

  const initial = name ? name[0].toUpperCase() : '?';
  const bgColor = name ? hashColor(name) : '#ccc';

  return (
    <Avatar
      size={size}
      style={{ background: bgColor, color: '#fff', fontWeight: 700, flexShrink: 0 }}
    >
      {initial}
    </Avatar>
  );
}

UserAvatar.propTypes = {
  avatar: PropTypes.string,
  name: PropTypes.string,
  size: PropTypes.number,
};

UserAvatar.defaultProps = {
  avatar: null,
  name: '',
  size: 32,
};
