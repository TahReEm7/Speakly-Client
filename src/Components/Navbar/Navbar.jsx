import { useContext, useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaBell, FaComments } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import ThemeToggle from "../../Context/ThemeContext";
import { AuthContext } from "../../Context/AuthContext";
import { scroller } from "react-scroll";
import useAxiosSecure from "../../Hooks/useAxiosSecure"; // Adjust path as needed
import { LayoutDashboard } from "lucide-react";
import toast from "react-hot-toast";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const axiosSecure = useAxiosSecure();

  // State to hold announcements count
  const [announcementCount, setAnnouncementCount] = useState(0);

  // Fetch announcements count on mount
  useEffect(() => {
    const fetchAnnouncementsCount = async () => {
      try {
        const response = await axiosSecure.get("/announcements");
        const announcements = response.data || [];
        setAnnouncementCount(announcements.length);
      } catch (error) {
        console.error("Failed to fetch announcements count:", error);
      }
    };

    fetchAnnouncementsCount();
  }, [axiosSecure]);

  const handleNotificationClick = () => {
    scroller.scrollTo("announcements", {
      duration: 500,
      delay: 0,
      smooth: "easeInOutQuart",
      offset: -70,
    });
    setIsDrawerOpen(false); 
  };

const handleLogout = async () => {
  try {
    await signOutUser();
    toast.success("Logged out successfully!");
    setIsDrawerOpen(false);
    navigate("/"); 
  } catch (err) {
    console.error("Logout failed:", err);
    toast.error("Logout failed. Please try again.");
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
              <button
                onClick={handleNotificationClick}
                className="btn btn-ghost btn-circle text-xl"
                title="View announcements"
              >
                <FaBell size={24} />
              </button>

              {announcementCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {announcementCount}
                </span>
              )}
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
                <ul className="menu dropdown-content mt-3 z-[1] p-3 shadow bg-base-200 rounded-box w-52 space-y-2">
                  <li className="text-center font-semibold text-md text-blue-500">
                   Hello, {user.displayName || user.email}
                  </li>
                  <li>
                    <NavLink to="/dashboard" className="btn btn-ghost" ><LayoutDashboard></LayoutDashboard> Dashboard</NavLink>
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
              onClick={handleNotificationClick} // You can later replace this with modal trigger
            >
              <FaBell className="mr-2" size={20} />
              Notifications
              {announcementCount > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {announcementCount}
                </span>
              )}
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
