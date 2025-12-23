import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import Post from "./pages/post/Post";
import Default from "./layouts/Default";
import PostLoader from "./pages/post/PostLoader";
import { axiosInstance } from "../api/axios";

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
        Component: Post, // React 방식의 데이터 통신
      },
      {
        path: "/post-loader",
        Component: PostLoader, // React Router 방식의 데이터 통신
        loader: async () => {
          // get 요청에 한해서만 사용 가능하다
          // 나머지는 ({ request })를 사용해야 한다.
          const { data } = await axiosInstance('/posts');
          return data;
        }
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
