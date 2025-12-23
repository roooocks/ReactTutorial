import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Dashboard from "./pages/dashboard/Dashboard";
import DashboardSetting from "./pages/dashboard/DashboardSetting";
import Default from "./pages/layouts/Default";
import Post from "./pages/post/Post";

const router = createBrowserRouter([
  {
    Component: Default,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/:locale?/about",
        element: <About />,
        loader: async () => {
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      },
      {
        path: '/group',
        children: [
          {
            path: "dashboard",
            Component: Dashboard,
            children: [
              {
                index: true,
                Component: DashboardHome
              },
              {
                path: "setting",
                Component: DashboardSetting,
                children: [
                  {
                    index: true,
                    element: <h1>DashboardSetting</h1>
                  },
                  {
                    path: "custom",
                    element: <h1>DashboardSettingCustom</h1>
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        path: '/post/*',
        Component: Post
      },
      {
        path: '/post?/:id/:test',
        Component: Post
      },
      {
        path: "*",
        element: <h1>404 not found.</h1>
      }
    ]
  },
]);
const Router = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default Router;