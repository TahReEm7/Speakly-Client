import { Link, NavLink } from "react-router-dom";
import { useContext, useState } from "react";
import { FaBell, FaBars } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { AuthContext } from "../../Context/AuthContext";
import ThemeToggle from "../../Context/ThemeContext";


const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      console.log("Logged out");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navLinks = (
    <>
      <NavLink to="/" className="btn btn-ghost text-base">Home</NavLink>
      <NavLink to="/membership" className="btn btn-ghost text-base">Membership</NavLink>
    </>
  );

  return (
    <div className="navbar bg-base-100 px-4 shadow-md">
      {/* Mobile Drawer Button */}
      <div className="navbar-start">
        <div className="drawer lg:hidden">
          <input
            id="nav-drawer"
            type="checkbox"
            className="drawer-toggle"
            checked={isDrawerOpen}
            onChange={() => setIsDrawerOpen(!isDrawerOpen)}
          />
          <div className="drawer-content">
            <label htmlFor="nav-drawer" className="btn btn-ghost lg:hidden text-xl">
              <FaBars />
            </label>
          </div>
          <div className="drawer-side z-50">
            <label htmlFor="nav-drawer" className="drawer-overlay" onClick={() => setIsDrawerOpen(false)}></label>
            <ul className="menu p-4 w-64 min-h-full bg-base-200 text-base-content space-y-2">
              {navLinks}
              {user ? (
                <>
                  <NavLink to="/dashboard">Dashboard</NavLink>
                  <button onClick={handleLogout} className="btn btn-outline w-full mt-2 flex items-center gap-2">
                    <FiLogOut /> Logout
                  </button>
                </>
              ) : (
                <NavLink to="/login">Join Us</NavLink>
              )}
              <ThemeToggle />
            </ul>
          </div>
        </div>

        {/* Logo + Name */}
        <Link to="/" className="btn btn-ghost text-xl font-bold">
          MyForum
        </Link>
      </div>

      {/* Desktop Nav */}
      <div className="navbar-center hidden lg:flex gap-2">
        {navLinks}
      </div>

      {/* Right */}
      <div className="navbar-end flex items-center gap-2">
        <ThemeToggle />
        <button className="btn btn-ghost btn-circle">
          <FaBell size={18} />
        </button>

        {user ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} className="avatar btn btn-ghost btn-circle">
              <div className="w-10 rounded-full">
                <img src={user.photoURL || "/default-avatar.png"} alt="Profile" />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content mt-3 z-[1] p-3 shadow bg-base-200 rounded-box w-52 space-y-1"
            >
              <li className="text-center font-semibold text-sm">{user.displayName || user.email}</li>
              <li><NavLink to="/dashboard">Dashboard</NavLink></li>
              <li>
                <button onClick={handleLogout} className="btn btn-sm btn-error text-white w-full">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary btn-sm">Join Us</Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
