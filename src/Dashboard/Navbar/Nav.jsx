import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaUser,
  FaPlusCircle,
  FaClipboardList,
  FaHome,
  FaBars,
  FaTimes,
  FaHouseUser,
  FaUsersCog,
  FaTasks,
  FaBullhorn,
  FaUserShield,
} from "react-icons/fa";
import ThemeToggle from "../../Context/ThemeContext";
import useUserRoleByEmail from "../../Hooks/useUserRoleByEmail";


const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { role, loading } = useUserRoleByEmail();
console.log("Role:", role, "Loading:", loading);
  const navItemClass = ({ isActive }) =>
    isActive
      ? "flex items-center gap-2 p-3 bg-blue-100 text-blue-700 font-semibold rounded"
      : "flex items-center gap-2 p-3 hover:bg-base-100 rounded";

  const closeDrawer = () => setIsOpen(false);

  const CommonLinks = (
    <>
      <NavLink to="/" className={navItemClass} onClick={closeDrawer}>
        <FaHome /> Home
      </NavLink>
      <NavLink to="/dashboard/profile" className={navItemClass} onClick={closeDrawer}>
        <FaUser /> My Profile
      </NavLink>
      <NavLink to="/dashboard/add-post" className={navItemClass} onClick={closeDrawer}>
        <FaPlusCircle /> Add Post
      </NavLink>
      <NavLink to="/dashboard/my-posts" className={navItemClass} onClick={closeDrawer}>
        <FaClipboardList /> My Posts
      </NavLink>
    </>
  );

  const AdminLinks = (
    <>
      <NavLink to="/dashboard/admin-profile" className={navItemClass} onClick={closeDrawer}>
        <FaHouseUser /> Admin Profile
      </NavLink>
      <NavLink to="/dashboard/manage-users" className={navItemClass} onClick={closeDrawer}>
        <FaUsersCog /> Manage Users
      </NavLink>
      <NavLink to="/dashboard/manage-activities" className={navItemClass} onClick={closeDrawer}>
        <FaTasks /> Manage Activities
      </NavLink>
      <NavLink to="/dashboard/make-announcement" className={navItemClass} onClick={closeDrawer}>
        <FaBullhorn /> Make Announcement
      </NavLink>
       <NavLink to="/dashboard/make-admin" className={navItemClass} onClick={closeDrawer}>
        <FaUserShield  /> Make Admin
      </NavLink>
    </>
  );

  return (
    <>
      {/* Mobile Topbar */}
      <div className="md:hidden p-4 flex justify-between items-center shadow bg-base-100">
        <h2 className="text-xl font-bold text-blue-600">Dashboard</h2>
        <button onClick={() => setIsOpen(true)} className="text-2xl">
          <FaBars />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 min-h-screen p-6 bg-base-300 shadow-md flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-blue-600 mb-6">Dashboard</h2>
          <nav className="flex flex-col gap-3">
            {!loading && (
              <>
                {CommonLinks}
                {role?.toLowerCase() === "admin" && AdminLinks}
              </>
            )}
          </nav>
        </div>
        <div className="mt-8">
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-base-300 bg-opacity-70 md:hidden">
          <aside className="w-64 h-full bg-base-300 p-6 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-blue-600">Dashboard</h2>
                <button onClick={closeDrawer} className="text-xl">
                  <FaTimes />
                </button>
              </div>
              <nav className="flex flex-col gap-3">
                {!loading && (
                  <>
                    {CommonLinks}
                    {role?.toLowerCase() === "admin" && AdminLinks}
                  </>
                )}
              </nav>
            </div>
            <div className="mt-8">
              <ThemeToggle />
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default Nav;
