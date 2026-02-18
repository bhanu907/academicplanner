import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const BASE_URL = "https://smart-academic-planner-backend-1.onrender.com";

  // Login with backend
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${BASE_URL}/api/auth/login`, {
        email,
        password,
      });

      alert(res.data.message || "Login successful");
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err.response?.data);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  // Google Sign-In (Firebase + Backend)
  const handleGoogleLogin = async () => {
    if (googleLoading) return;
    setGoogleLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);

      const user = result.user;

      // 🔥 Send Google email to backend
      const res = await axios.post(`${BASE_URL}/api/auth/google`, {
        email: user.email,
      });

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="left">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="student"
          />
          <h2>Smart Academic Planner</h2>
          <p>Organize your academics easily</p>
        </div>

        <div className="right">
          <h2>Sign In</h2>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn">
              Login
            </button>
          </form>

          <button
            onClick={handleGoogleLogin}
            className="google-btn"
            disabled={googleLoading}
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
            />
            Continue with Google
          </button>

          <p>
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
