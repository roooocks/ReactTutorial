import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import Post from "./pages/post/Post";
import Default from "./layouts/Default";
import PostLoader from "./pages/post/PostLoader";
import { axiosInstance } from "../api/axios";
import PostLoading from "./pages/post/PostLoading";

const router = createBrowserRouter([
  {
    Component: Default,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/post",
        Component: Post,
      },
      {
        path: "/post-loader",
        Component: PostLoader,
        loader: async () => {
          // 아래 구문을 쓰면 로딩 문제에 대한 warning문이 나온다.
          // 내용은 대강 "아니 님아 라우트 전환이 안일어나는 동안 보여줄 대체 UI좀 적용하셈;;"
          // 다만 로딩 UI 추가를 해도 Home > Post-Loader로 넘어가는 경우에는 로딩이 안된다.
          // 무조건 Post-Loader 라우터 위치에 있을 때만 작동한다.
          // 만약 다른 라우터에서 넘어가는 부분에 로딩을 넣을거면...
          //  - NavLink의 isPending 쓰던가
          //  - Suspense를 PostLoader의 내용에 감싸주던가
          const { data } = await axiosInstance('/posts');
          return data;
        },
        HydrateFallback: PostLoading
      },
    ],
  },
]);

export default function Router() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
