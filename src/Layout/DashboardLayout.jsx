import React from "react";
import { Outlet } from "react-router-dom";
import Nav from "../Dashboard/Navbar/Nav";

const DashboardLayout = () => {
  return (
    <div className="md:grid md:grid-cols-[260px_1fr] min-h-screen">
      <Nav />
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
