import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';
import useUserRoleByEmail from '../Hooks/useUserRoleByEmail';
import GlobalLoader from '../Components/Loader/Loader';

const AdminRoute = ({ children }) => {
  const { user, loading: authLoading } = useContext(AuthContext);
  const { role, loading: roleLoading } = useUserRoleByEmail();
  const location = useLocation();

  if (authLoading || roleLoading) {
    return <GlobalLoader />;
  }

  if (!user || role !== 'admin') {
    return <Navigate to="/forbidden" state={{ from: location }} replace />;
  }

  return children;
};

export default AdminRoute;
