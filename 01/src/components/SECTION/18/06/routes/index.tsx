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
        // 보통 다국어 지원할 때 /en/about, /jp/about 형식으로 지원한다.
        // 특정 국가의 경우 /about만 써도 가능하도록 하는 형태에서 자주 쓰인다고 한다.
        // 대신 기본 값을 지정을 해줘야 한다. About 컴포넌트 확인
        path: "/:locale?/about",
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
        // 옵셔널 세그먼트는 패스 속성에 적혀있는 세그먼트 각각의 뒤에 ?를 붙여주면 된다.
        // 이러면 특정 세그먼트를 생략할 수 있게 된다.
        // 아래의 경우 post를 생략하겠다는 의미다.
        path: '/post?/:id/:test',
        Component: Post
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