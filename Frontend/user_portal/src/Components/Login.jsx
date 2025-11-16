import React, { useState } from "react";
import "../Styles/Login.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link } from "react-router-dom";
import axios from "axios";

export const Login = () => {

  const [password, setPasswordValue] = useState("");
  const [email, setEmailValue] = useState("");

  const setPassword = (e) => {
    setPasswordValue(e.target.value);
  };

  const setEmail = (e) => {
    setEmailValue(e.target.value);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    //console.log("Email " + email + " Password " + password);

    const userData = {
      email: email,
      password: password,
    };

    try {
      const loginRequest = await axios.post(
        "http://localhost:8080/login",
        userData
      );

      //console.log(userData);
      //console.log(loginRequest);
      if (!loginRequest.data) {
        alert("Invalid Credentials or Unregistered User");
      } else {
        window.location.href = '/home'
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="findUser">
      <h3>Log In Portal</h3>
      <form className="findUserForm" onSubmit={handleLogin}>
        <div className="inputGrp">
          <label htmlFor="email"> Email </label>
          <input
            type="email"
            id="email"
            autoComplete="off"
            placeholder="Enter your email"
            value={email}
            onChange={setEmail}
            required
          />
          <label htmlFor="name"> Password </label>
          <input
            type="password"
            id="password"
            autoComplete="off"
            placeholder="Enter your password"
            value={password}
            onChange={setPassword}
            required
          />
          <button type="submit" class="btn btn-success">
            Log In
          </button>
        </div>
      </form>
      <div className="signup">
        <p>Not Registered?</p>
        <Link to={"/signup"} type="button" class="btn btn-outline-info">
          Sign Up
        </Link>
      </div>
    </div>
  );
};
