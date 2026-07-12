
import React, { useState } from "react";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

const Signin = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const createacc = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/signin",
        {
          name,
          email,
          password,
        }
      );

      console.log(response);

      Swal.fire({
        title: "Success!",
        text: `${response.data.message} ❤️❤️❤️`,
        icon: "success",
      });

      navigate("/");
    } catch (e) {
      Swal.fire({
        title: "Error!",
        text: e.message,
        icon: "error",
      });
    }
  };

  return (
    <>
      <div className="main-container">
        <div className="login-box">

          <h1>Signin Page</h1>

          <label>Username:</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <br />
          <br />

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
            onClick={createacc}
          >
            Signin
          </button>

          <p className="para-style-dont-have-acc">
            Already have an account?
            <Link to="/"> Login</Link>
          </p>

        </div>
      </div>
    </>
  );
};

export default Signin;
