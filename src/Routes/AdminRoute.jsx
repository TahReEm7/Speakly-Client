import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";


const AdminRoute = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
  
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
   
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />; 
};

export default AdminRoute;
