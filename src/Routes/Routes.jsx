import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home/Home";
import Membership from "../Pages/Membership/Membership";
import Login from "../Login/Login";
import Registration from "../Login/Registration";
import DashboardLayout from "../Layout/DashboardLayout";
import PostDetails from "../Pages/PostDetails/PostDetails";
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <Home />, 
      },
      {
        path: "membership", 
        element: <Membership />,
      },
      {
        path : "posts/:id",
        element: <PostDetails />, 
      }
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <div>Dashboard Home</div>, 
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
    {
    path: "/registration",
    element: <Registration />,
  },
]);

export default router;
