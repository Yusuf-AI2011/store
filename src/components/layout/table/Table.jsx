import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ConfirmDelete from "../../confirmModal/confirmDelete";
import ConfirmEdit from "../../confirmModal/confirmEdit";

const Table = () => {
  const [productData, setProductData] = useState({
    data: [],
  });
  const [carsData, setCarsData] = useState({
    data: [],
  });
  const [usersData, setUsersData] = useState({
    data: [],
  });
  const [Delete, setDelete] = useState({
    click: false,
  });
  const [Edit, setEdit] = useState({
    click: false,
  });
  const location = useLocation();
  const path = location.pathname;

  useEffect(() => {
    async function getMethod() {
      const productsResponse = await axios.get(
        `http://localhost:3000/Products`,
      );
      setProductData({
        data: productsResponse?.data,
      });
      const carsResponse = await axios.get(`http://localhost:3000/Cars`);
      setCarsData({
        data: carsResponse?.data,
      });
      const usersResponse = await axios.get(`http://localhost:3000/Users`);
      setUsersData({
        data: usersResponse?.data,
      });
    }
    getMethod();
  }, []);

  return (
    <div>
      {Delete.click ? <ConfirmDelete /> : null}
      {Edit.click ? <ConfirmEdit /> : null}
      <table>
        <thead>
          {path == "/dashboard/products" ? (
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          ) : path == "/dashboard/cars" ? (
            <tr>
              <th>ID</th>
              <th>Make</th>
              <th>Model</th>
              <th>Actions</th>
            </tr>
          ) : path == "/dashboard/users" ? (
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          ) : null}
        </thead>
        <tbody>
          {path == "/dashboard/products"
            ? productData?.data?.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>
                    <button
                      onClick={() => {
                        setEdit({
                          click: true,
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setDelete({
                          click: true,
                        });
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            : path == "/dashboard/cars"
              ? carsData?.data?.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.make}</td>
                    <td>{item.model}</td>
                    <td>
                      <button
                        onClick={() => {
                          setEdit({
                            click: true,
                          });
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setDelete({
                            click: true,
                          });
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              : path == "/dashboard/users"
                ? usersData?.data?.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>
                        <button
                          onClick={() => {
                            setEdit({
                              click: true,
                            });
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setDelete({
                              click: true,
                            });
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                : null}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
