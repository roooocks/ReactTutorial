import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";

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
    Component: About, // 다 좋은데 JSX 문법 사용이 불가능 해진다.
  },
  {
    path: "/post",
    element: <h1>Post Page</h1>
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