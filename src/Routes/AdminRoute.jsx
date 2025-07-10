import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import useUserRoleByEmail from "../Hooks/useUserRoleByEmail";
import GlobalLoader from "../Components/Loader/Loader";


const AdminRoute = () => {
  const { user } = useContext(AuthContext);
  const { role, loading } = useUserRoleByEmail();

  if (!user) {
  
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return <GlobalLoader></GlobalLoader>;
  }

  if (role !== "admin") {
   
    return <Navigate to="/" replace />;
  }

  return <Outlet />; 
};

export default AdminRoute;
