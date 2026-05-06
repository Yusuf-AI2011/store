import React from "react";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const path = location?.pathname;
  return (
    <div className="w-[100%] h-[10vh] border-b-2">
      <h1>
        {path == "/dashboard/products"
          ? "Products"
          : path == "/dashboard/cars"
            ? "Cars"
            : path == "/dashboard/users"
              ? "Users"
              : null}
      </h1>
    </div>
  );
};

export default Navbar;
