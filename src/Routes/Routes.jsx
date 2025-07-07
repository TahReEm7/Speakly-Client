import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "./HomeLayout"; // Make sure this component is imported

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>home</div> ,
    children: [
      {
        index: true,
        element: <div>hi</div>,
      },
    ],
  },
]);

export default router;
