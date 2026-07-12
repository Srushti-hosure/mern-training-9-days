import React, { useState } from "react";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const logincheck = async () => {
    try {
      const response = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      console.log(response);

      Swal.fire({
        title: "Success!",
        text: `${response.data} ❤️❤️❤️❤️❤️❤️`,
        icon: "success",
      });

      navigate("/body");
    } catch (e) {
      Swal.fire({
        title: "Error!❌",
        text: e.message,
        icon: "error",
      });
    }
  };

  return (
    <>
      <div className="main-container">
        <div className="login-box">
          <h1>Login Page</h1>

          <label>Email:</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <br />
          <br />

          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <br />
          <br />

          <button
            className="login-button-style"
            onClick={logincheck}
          >
            Login
          </button>

          <p className="para-style-dont-have-acc">
            Don't have an account?{" "}
            <Link to="/signin">Sign In</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;