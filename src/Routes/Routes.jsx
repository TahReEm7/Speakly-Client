import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home/Home";
import Membership from "../Pages/Membership/Membership";
import Login from "../Login/Login";
import Registration from "../Login/Registration";
import DashboardLayout from "../Layout/DashboardLayout";
import PostDetails from "../Pages/PostDetails/PostDetails";
import PrivateRoute from "./PrivateRoute";
import DashHome from "../Dashboard/Home/DashHome";
import UpdateProfile from "../Pages/Profile/UpdateProfile";
import Profile from "../Pages/Profile/Profile";
import AddPost from "../Pages/Add Post/AddPost";
import MyPost from "../Pages/My Post/MyPost";
import CommentPage from "../Components/CommentPage/CommentPage";
import ManageAdmin from "../Pages/MakeAdmin/MakeAdmin";
import MakeAnnouncement from "../Pages/MakeAnnouncement/MakeAnnouncement";
import ManageActivities from "../Pages/ManageActivities/ManageActivities";

import AdminProfile from "../Pages/AdminProfile/AdminProfile";
import Payment from "../Payment/Payment";
import AdminRoute from "./AdminRoute";
import ErrorPage from "../Components/ErrorPage";
import NotAdminPage from "../Components/NotAdminPage/NotAdminPage";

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
        path: "posts/:id",
        element: <PostDetails />,
      },
    
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <DashHome></DashHome>,
      },
        {
    path: "/dashboard/profile",
    element: (
      <PrivateRoute>
        <Profile />
      </PrivateRoute>
    ),
  },
   {
    path: "/dashboard/profile-update",
    Component: UpdateProfile,
  },
  {
    path: "/dashboard/add-post",
    element: <PrivateRoute><AddPost /></PrivateRoute>,
  },
  {
    path : "/dashboard/my-posts",
    element: <PrivateRoute><MyPost></MyPost></PrivateRoute>,
  },
  {
    path: "/dashboard/comment/:postId",
    element: <PrivateRoute><CommentPage></CommentPage></PrivateRoute>,
  },
  {
    path: "/dashboard/manage-users",
    element: <AdminRoute><PrivateRoute><ManageAdmin /></PrivateRoute></AdminRoute> ,
  },
   {
    path: "/dashboard/admin-profile",
    element: <AdminRoute><PrivateRoute><AdminProfile /></PrivateRoute></AdminRoute> ,
  },
    {
    path: "/dashboard/make-announcement",
    element: <AdminRoute><PrivateRoute><MakeAnnouncement /></PrivateRoute></AdminRoute> ,
  },
  {
    path: "/dashboard/manage-activities",
    element: <AdminRoute><PrivateRoute><ManageActivities /></PrivateRoute></AdminRoute> ,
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
  {
  path: "/payment",
  element: <PrivateRoute><Payment /></PrivateRoute>,
},
 {
  path: "/forbidden",
  element: <NotAdminPage></NotAdminPage> ,
},
{
   path: "/*",
  element: <ErrorPage></ErrorPage>,
}
]);

export default router;
