import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Dashboard from "./pages/dashboard/Dashboard";
import DashboardSetting from "./pages/dashboard/DashboardSetting";
import Default from "./pages/layouts/Default";
import Post from "./pages/post/Post";
import Login from "./pages/auth/Login";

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
        path: '/login',
        Component: Login,
        // <Form> 태그는 라우터의 action과 함께 사용 가능하다.
        action: async ({ request }) => {
          // GET을 제외한 POST, PUT, PATCH, DELETE는 매개변수로 request를 받을 수 있다.
          // GET은 어디서 받냐? Form의 action 속성에서 경로를 정해서 전달하는걸로 받는다.
          const formData = await request.formData();
          const email = formData.get('email');
          const pw = formData.get('pw');

          console.log(email, pw); // GET은 안된다. 위에도 적어 놨다.
          return { message: '로그인 성공' }; // 이 값은 Form 태그 컴포넌트에서 useFormData 훅으로 받을 수 있다. 지금의 경우 const data로 받고 data.message를 쓰면 된다.
        }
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