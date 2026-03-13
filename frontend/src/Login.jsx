import React, { useState } from "react";
import "./loginstyle.css";
import loginBoy from "./assets/loginBoy.png";

function Login() {

  const [role, setRole] = useState("student");

  return (
    <div className="page">

      <div className="container">

        {/* LEFT LOGIN */}
        <div className="login-section">

          {/* ROLE TOGGLE */}
          <div className="role-toggle">

            <button
              className={role === "student" ? "active" : ""}
              onClick={() => setRole("student")}
            >
              Student
            </button>

            <button
              className={role === "teacher" ? "active" : ""}
              onClick={() => setRole("teacher")}
            >
              Teacher
            </button>

          </div>

          <h1>{role === "student" ? "Student Login" : "Teacher Login"}</h1>

          <p>Enter your account details</p>

          <div className="input-group">
            <label>Username</label>
            <input type="text" placeholder="Enter username" />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="Enter password" />
          </div>

          <div className="forgot">Forgot Password?</div>

          <button className="login-btn">
            {role === "student" ? "Login as Student" : "Login as Teacher"}
          </button>

          <div className="signup">
            Don't have an account?
            <button className="signup-btn">Sign up</button>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="right-section">

          <div className="content">

            <h2>
              Welcome to <br />
              Student Engagement & Participation Tracker
            </h2>

            <p>Login to access your account</p>

            <img src={loginBoy} alt="student" className="login-img" />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;