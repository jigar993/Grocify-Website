import { useState } from "react";

import Home from "./Component/Home/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Fruits from "./Component/Fruits/Fruits";
import Dairy from "./Component/Dairy/Dairy";
import Seafood from "./Component/Seafood/Seafood";
import Allproduct from "./Component/Allproduct/Allproduct";
import Layout from "./Component/Layout/Layout";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: '/',
          element:<Home/>
        },
        {
          path: "/fruits",
          element: <Fruits />,
        },
        {
          path: "/dairy",
          element: <Dairy />,
        },
        {
          path: "/seafood",
          element: <Seafood />,
        },
        {
          path: "/allproduct",
          element: <Allproduct />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
