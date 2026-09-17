import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google';
import '../Login.css'
import { FaEnvelope, FaLock } from "react-icons/fa";


function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        // CHECK LOGIN
        if (
            email === "user12@gmail.com" &&
            password === "1234"
        ) {
            localStorage.setItem("login", true);
            navigate("/home");
        }
        else {

            alert("Wrong Email or Password");
        }
    }
    function handleSuccess(response) {
        console.log(response);
        localStorage.setItem("login", true);
        navigate("/home");
    }

    function handleError() {
        console.log("Login Failed");
    }
    return (
       
<div className="login-page">
  <div className="container">
    <div className="row justify-content-center align-items-center min-vh-100">
      <div className="col-md-6 col-lg-5">

        <div className="card login-card border-0 shadow-lg">

          <div className="card-body p-5">

            <div className="text-center mb-4">
              <h2 className="fw-bold">Welcome Back 👋</h2>
              <p className="text-muted">
                Login to continue your journey
              </p>
            </div>

            <form>

              <div className="input-group mb-3">
                <span className="input-group-text">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter user12@gmail.com"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="input-group mb-3">
                <span className="input-group-text">
                  <FaLock />
                </span>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter 1234"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="d-flex justify-content-between mb-3">
                <div>
                  <input type="checkbox" className="form-check-input me-2" />
                  Remember me
                </div>

                <a href="/" className="text-decoration-none">
                  Forgot Password?
                </a>
              </div>

              <button
                type="button"
                className="btn btn-primary w-100 login-btn"
                onClick={handleLogin}
              >
                Login
              </button>

              <div className="text-center my-4 text-muted">
                OR
              </div>

              <div className="d-flex justify-content-center">
                <GoogleLogin
                  onSuccess={handleSuccess}
                  onError={handleError}
                />
              </div>

              <p className="text-center mt-4 text-muted">
                Don't have an account?
                <span
                  className="text-primary fw-bold ms-2"
                  style={{ cursor: "pointer" }}
                >
                  Register
                </span>
              </p>

            </form>

          </div>

        </div>

      </div>
    </div>
  </div>
</div>
    )
}

export default Login