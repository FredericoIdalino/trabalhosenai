import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { storage } from '../utils/storage';

export default function PrivateRoute({ children }) {
  const token = storage.getToken();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

PrivateRoute.propTypes = {
  children: PropTypes.node.isRequired,
};
