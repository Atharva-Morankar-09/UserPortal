import React, { useState } from "react";
import "../Styles/Signup.css";
import { Link } from "react-router-dom";
import axios from "axios";

export const Signup = () => {

  const [name, setNameValue] = useState("");
  const [email, setEmailValue] = useState("");
  const [password, setPasswordValue] = useState("");
  const [confirmPassword, setConfirmPasswordValue] = useState("");

  const setName = (e) => {
    setNameValue(e.target.value);
  }

  const setEmail = (e) => {
    setEmailValue(e.target.value);
  }

  const setPassword = (e) => {
    setPasswordValue(e.target.value);
  }

  const setConfirmPassword = (e) => {
    setConfirmPasswordValue(e.target.value)
  }

  const handleSignup = async (e) => {
    e.preventDefault();

    if(password!==confirmPassword){
      alert("Passwords Don't Match")
    }
    else{

      const userData = {
        "name": name,
        "email": email,
        "password": password
      }
  
      //console.log(userData);
      try{
        const registerRequest = await axios.post("http://localhost:8080/signup", userData);
  
        //console.log(registerRequest);
  
        if(!registerRequest.data){
          alert("User already exists")
        }
        else{
          alert("Successfully Registered")
          window.location.href = '/';
        }
      }
      catch(error){
        console.error(error);
      }
    }

  }

  return (
    <div className="addUser">
      <h3>Sign Up Portal</h3>
      <form className="addUserForm" onSubmit={handleSignup}>
        <div className="inputGrp">
          <label htmlFor="name"> Name </label>
          <input
            type="text"
            id="name"
            autoComplete="off"
            placeholder="Enter your name"
            value={name}
            onChange={setName}
            required
          />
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
          <label htmlFor="name">Confirm Password </label>
          <input
            type="password"
            id="confirmPassword"
            autoComplete="off"
            placeholder="Re-Enter your password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            required
          />
          <button type="submit" class="btn btn-info">
            Sign Up
          </button>
        </div>
      </form>
      <div className="login">
        <p>Already Registered?</p>
        <Link to={"/"} type="button" class="btn btn-outline-success">
          Log In
        </Link>
      </div>
    </div>
  );
};
