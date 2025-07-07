import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home/Home";
import Login from "../Login/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <Home />, // ✅ FIXED
      },
      {
        path: "membership", // ✅ Don't need slash for nested route
        element: <div>Membership Page</div>,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

export default router;
