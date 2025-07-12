import React, { Children, use } from 'react';

import { Navigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import useUserRoleByEmail from '../Hooks/useUserRoleByEmail';


const AdminRoute = ({ children }) => {
    const { user, loading } = use(AuthContext)
    const { role, roleLoading } = useUserRoleByEmail();

    if (loading || roleLoading) {
        return <span className="loading loading-spinner loading-xl"></span>
    }

    if (!user || role !== 'admin') {
        return <Navigate state={{ from: location.pathname }} to="/forbidden"></Navigate>
    }

    return children;
};

export default AdminRoute;