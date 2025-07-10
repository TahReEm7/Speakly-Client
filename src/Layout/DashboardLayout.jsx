import React from "react";
import { Outlet } from "react-router-dom";
import Nav from "../Dashboard/Navbar/Nav";
import { Toaster } from "react-hot-toast";


const DashboardLayout = () => {
  return (
    <div className="md:grid md:grid-cols-[260px_1fr] min-h-screen">
        <Toaster position="top-center" reverseOrder={false} />
      <Nav />
      <main className="p-4">
        <Outlet />
      </main>
 
    </div>
  );
};

export default DashboardLayout;
