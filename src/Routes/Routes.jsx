import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";


const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />, 
    children: [
      {
        index: true,
        element: <div>hi</div>,
      },
    ],
  },
]);

export default router;
