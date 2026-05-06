import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const navigate = useNavigate();

  function HandleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function SubmitMethod(e) {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password.trim()) {
      return alert("Fill all inputs!");
    }

    if (formData.username == "yusuf" && formData.password == "yusuf123") {
      const token = "thistokenisveryverybig";
      localStorage.setItem("token", token);
      navigate("/dashboard/products");
    } else {
      return alert("Invalid username or password!");
    }
  }

  return (
    <div>
      <form onSubmit={SubmitMethod}>
        <input
          name="username"
          onChange={HandleChange}
          placeholder="username"
          type="text"
        />
        <input
          name="password"
          onChange={HandleChange}
          placeholder="password"
          type="password"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Login;
