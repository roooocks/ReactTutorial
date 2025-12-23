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
        // 이러면 post로 시작하는 모든 경로는 해당 라우트에 매칭이 된다.
        // 다만 "먼저 등록한 라우터를 우선"적으로 찾기 때문에 아래에 있는 라우터는 절대 접근이 불가능하게 된다.
        // 다만 같은 컴포넌트면 인식을 한다... 다른 컴포넌트인데 시작 경로가 같은 경우에의 이야기다.
        // 보통 404 not found 페이지를 보여줄 때 사용한다고...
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