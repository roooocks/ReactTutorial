import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Dashboard from "./pages/dashboard/Dashboard";
import DashboardSetting from "./pages/dashboard/DashboardSetting";
import Default from "./pages/layouts/Default";
import DashboardLayout from "./pages/layouts/DashboardLayout";

// 라우트 레이아웃
// 중첩 라우트를 사용하지만 추가적인 세그먼트가 생기는게 싫을 경우 사용하는 방식
// pages 폴더 안에 layouts 폴더를 추가하고 거기서 관리한다.
// 중첩 라우트와 똑같지만 path 속성을 사용하지 않는게 특징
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
        Component: DashboardLayout,
        children: [
          {
            path: "/dashboard",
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
      }
    ]
  },
]);
const Router = () => {
  return (
    <>
      {/* 2. 경로 설정한 라우터 적용 */}
      <RouterProvider router={router} />
    </>
  );
};

export default Router;