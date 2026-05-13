import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = () => {

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-800 transition-all duration-300">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="p-4 md:p-6">

          <Outlet />

        </div>

      </div>

    </div>
  );
};

export default DashboardLayout;