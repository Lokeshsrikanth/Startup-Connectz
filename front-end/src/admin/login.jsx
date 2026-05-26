import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import axios from "axios"; // Add axios for API requests
import "./login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate(); // Initialize useNavigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = {};

    if (!username.trim()) {
      validationErrors.username = "Username is required.";
    }

    if (!password) {
      validationErrors.password = "Password is required.";
    } else if (password.length < 8) {
      validationErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        // Send login data to backend
        const response = await axios.post("http://localhost:5000/api/admin/login", {
          username,
          password,
        });

        const { token, role } = response.data;

        // Store token in localStorage (or sessionStorage, or cookies)
        localStorage.setItem("authToken", data.token);

        // Redirect based on role (admin or user)
        if (role === "admin") {
          navigate("/admin"); // Redirect to admin dashboard
        } else {
          navigate("/user-dashboard"); // Redirect to user dashboard
        }

      } catch (error) {
        // Handle any errors (e.g., invalid credentials)
        setErrors({ general: "Invalid username or password." });
      }
    }
  };

  return (
    <div className="login-container">
      <h2>ADMIN LOGIN</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            aria-label="Username"
          />
          <span className="icon">👤</span>
        </div>
        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label="Password"
          />
          <span className="icon">🔒</span>
        </div>
        {Object.keys(errors).length > 0 && (
          <div className="error-message">
            {errors.general && <span>{errors.general}</span>}
            {errors.username && <span>{errors.username}</span>}
            {errors.password && <span>{errors.password}</span>}
          </div>
        )}
        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
      <a href="#" className="lost-password">
        Lost Password?
      </a>
    </div>
  );
};

export default Login;
