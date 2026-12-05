import { Outlet } from "react-router";
import Sidebar from "../components/layouts/Sidebar";
import Header from "../components/layouts/Header";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
