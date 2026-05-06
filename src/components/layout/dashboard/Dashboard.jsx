import React from "react";
import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import Table from "../table/Table";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="w-full">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
