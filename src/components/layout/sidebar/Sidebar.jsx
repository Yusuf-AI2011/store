import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-[15%] h-[100vh] border-r-2 ">
      <ul>
        <li>
          <NavLink to="/dashboard/products">Products</NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/cars">Cars</NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/users">Users</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
