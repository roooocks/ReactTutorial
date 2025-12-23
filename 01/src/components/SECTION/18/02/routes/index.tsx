import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Dashboard from "./pages/dashboard/Dashboard";
import DashboardSetting from "./pages/dashboard/DashboardSetting";

// 리액트 라우터 연결
// 1. 라우터 인스턴스(라우트 경로 입력)
// 배열 안에 있는 객체를 라우터 객체라 부른다.
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/about",
    element: <About />
  },
  {
    path: "/dashboard",
    Component: Dashboard,
    // 중첩 라우트 방식
    children: [
      {
        // path: "", // 기본 방식
        index: true, // 인덱스 라우트. 별도의 chlidren 속성을 못가진다.
        Component: DashboardHome
      },
      {
        path: "setting", // v7에서 중첩된 라우트의 패스에는 "/"를 붙이지 않는다. 붙이면 에러임ㅋㅋ
        Component: DashboardSetting,
        children: [
          {
            index: true,
            element: <h1>DashboardSetting</h1>
          },
          {
            path: "custom", // /dashboard/setting/custom
            element: <h1>DashboardSettingCustom</h1>
          }
        ]
      }
    ]
  }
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