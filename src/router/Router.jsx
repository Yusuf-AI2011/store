import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Login from "../components/auth/Login";
import Dashboard from "../components/layout/dashboard/Dashboard";
import Table from "../components/layout/table/Table";

const Router = () => {
  const token = localStorage.getItem("token");

  return (
    <div>
      <Routes>
        {token == "thistokenisveryverybig" ? (
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="products" element={<Table />} />
            <Route path="cars" element={<Table />} />
            <Route path="users" element={<Table />} />
          </Route>
        ) : (
          <Route path="/login" element={<Login />} />
        )}
        <Route path="*" element={<h1>Something went wrong!</h1>} />
      </Routes>
    </div>
  );
};

export default Router;
