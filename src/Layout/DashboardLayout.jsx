import React from 'react';
import { Outlet } from 'react-router';
import Nav from '../Dashboard/Navbar/Nav';

const DashboardLayout = () => {
    return (
        <div>
            <Nav></Nav>
            <Outlet></Outlet>
        </div>
    );
};

export default DashboardLayout;