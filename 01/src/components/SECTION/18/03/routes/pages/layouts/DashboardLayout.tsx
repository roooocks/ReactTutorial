import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <>
      <h1>DashboardLayout Component</h1>
      <Outlet />
    </>
  );
};

export default DashboardLayout;