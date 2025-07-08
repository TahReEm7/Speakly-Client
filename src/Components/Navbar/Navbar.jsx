import { useContext, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaBell, FaComments } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import ThemeToggle from "../../Context/ThemeContext";
import { AuthContext } from "../../Context/AuthContext";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOutUser();
      setIsDrawerOpen(false);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-primary border-b-2 border-primary pb-1"
      : "hover:text-primary transition";

  return (
    <div className="drawer sticky top-0 z-50 w-full bg-base-100/60 backdrop-blur-md shadow-md">
      <input
        id="nav-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={isDrawerOpen}
        onChange={() => setIsDrawerOpen(!isDrawerOpen)}
      />

      {/* Top Navbar */}
      <div className="drawer-content w-full">
        <div className="flex justify-between items-center px-4 py-3 md:py-4">
          {/* Logo */}
          <span
            onClick={() => {
              navigate("/");
              scrollToTop();
            }}
            className="text-2xl font-extrabold tracking-tight bg-clip-text bg-gradient-to-r from-primary to-secondary cursor-pointer flex items-center gap-2"
          >
            <FaComments />
            Speakly
          </span>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-base font-medium">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/membership" className={linkClass}>
              Membership
            </NavLink>

            <ThemeToggle />

            {/* Notification Button (Bigger) */}
            <div className="relative">
              <button className="btn btn-ghost btn-circle text-xl">
                <FaBell size={24} />
              </button>

              {/* Future: Add dropdown or modal for notifications */}
              {/* Example Badge:
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs px-1 rounded-full">
                3
              </span> */}
            </div>

            {/* Authenticated / Guest */}
            {user ? (
              <div className="dropdown dropdown-end">
                <div tabIndex={0} className="avatar btn btn-ghost btn-circle">
                  <div className="w-10 rounded-full">
                    <img
                      src={user.photoURL || "/default-avatar.png"}
                      alt="Profile"
                    />
                  </div>
                </div>
                <ul className="menu dropdown-content mt-3 z-[1] p-3 shadow bg-base-200 rounded-box w-52 space-y-1">
                  <li className="text-center font-semibold text-sm">
                    {user.displayName || user.email}
                  </li>
                  <li>
                    <NavLink to="/dashboard">Dashboard</NavLink>
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="btn btn-sm btn-error text-white w-full"
                    >
                      <FiLogOut className="mr-2" />
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <NavLink to="/login" className="btn btn-primary">
                Join Us
              </NavLink>
            )}
          </nav>

          {/* Mobile Hamburger Icon */}
          <label htmlFor="nav-drawer" className="md:hidden cursor-pointer">
            <FaBars size={22} />
          </label>
        </div>
      </div>

 
{/* Mobile Drawer */}
<div className="drawer-side z-50 lg:hidden">
  <label
    htmlFor="nav-drawer"
    className="drawer-overlay"
    onClick={() => setIsDrawerOpen(false)}
  ></label>

  <div className="menu p-4 w-64 min-h-full bg-base-200 text-base-content flex flex-col justify-between">
    {/* Top Section: Logo + Close + ThemeToggle + User Name */}
    <div>
      <div className="flex items-center justify-between mb-4">
        <div
          onClick={() => {
            navigate("/");
            scrollToTop();
            setIsDrawerOpen(false);
          }}
          className="text-xl font-bold text-primary cursor-pointer flex items-center gap-2"
        >
          <FaComments />
          Speakly
        </div>

        {/* Close Button */}
        <button
          onClick={() => setIsDrawerOpen(false)}
          className="btn btn-sm btn-circle"
        >
          ✕
        </button>
      </div>

      {/* Theme Toggle */}
      <div className="mb-4">
        <ThemeToggle />
      </div>

      {/* User Name */}
      {user && (
        <div className="text-sm font-semibold text-center mb-4">
          {user.displayName || user.email}
        </div>
      )}

      {/* Navigation Links */}
      <ul className="space-y-3">
        <li>
          <NavLink
            to="/"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded hover:bg-base-300"
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/membership"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded hover:bg-base-300"
          >
            Membership
          </NavLink>
        </li>
        {user && (
          <li>
            <NavLink
              to="/dashboard"
              onClick={() => setIsDrawerOpen(false)}
              className="rounded hover:bg-base-300"
            >
              Dashboard
            </NavLink>
          </li>
        )}
      </ul>
    </div>

    {/* Bottom Section: Notifications + Logout/Join */}
    <div className="space-y-3 pt-4">
      {/* Notification */}
      <button
        className="btn btn-ghost w-full justify-start text-base"
        onClick={() => setIsDrawerOpen(false)} // You can later replace this with modal trigger
      >
        <FaBell className="mr-2" size={20} />
        Notifications
      </button>

      {user ? (
        <button
          onClick={handleLogout}
          className="btn btn-outline w-full flex items-center gap-2"
        >
          <FiLogOut /> Logout
        </button>
      ) : (
        <NavLink
          to="/login"
          onClick={() => setIsDrawerOpen(false)}
          className="btn btn-primary w-full"
        >
          Join Us
        </NavLink>
      )}
    </div>
  </div>
</div>


    </div>
  );
};

export default Navbar;
