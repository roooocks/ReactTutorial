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
        path: "/about",
        element: <About />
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
        // "/post/:id" => 이러면 id 값만 받아오면 되서 매번 코드 생성 필요가 없다.
        // 이걸 동적 세그먼트라고 부른다.
        // 동시에 여러개도 가능하다.
        // 주의) 같은 이름의 동적 세그먼트는 쓰면 에러걸린다.
        path: '/post/:id/:test',
        Component: Post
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