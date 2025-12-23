import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Dashboard from "./pages/dashboard/Dashboard";
import DashboardSetting from "./pages/dashboard/DashboardSetting";
import Default from "./pages/layouts/Default";

// 라우트 프리픽스
// 라우트 레이아웃이 세그먼트 추가 없이 라우트 중첩을 활용하는 방식
// 지금 할 프리픽스는 다른거 다 하지 않고 오직 세그먼트만 추가하는 방식이다.
//  - Component, element 사용 안하고 오직 path만 사용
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
        // Component: DashboardLayout,
        path: '/group', // 실제 사용자의 URL에 이게 포함이 되어야 한다.
        children: [
          {
            path: "dashboard", // 프리픽스의 경우 자식들의 path는 전부 슬래시를 빼야 한다.
            Component: Dashboard,
            children: [
              {
                index: true,
                Component: DashboardHome
              },
              {
                path: "setting", // /group/dashboard/setting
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