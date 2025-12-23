import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <>
      <h1>Dashboard Component</h1>

      {/* 이걸 안쓰면 중첩 라우터 사용이 안된다. */}
      {/* 꼭 중첩 라우터의 부모 컴포넌트에 Outlet을 달아줘야 한다. */}
      <Outlet />
    </>
  );
};

export default Dashboard;