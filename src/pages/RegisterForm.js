import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

function RegisterForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const BASE_URL = "https://smart-academic-planner-backend-1.onrender.com";

  // Register with backend
  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await axios.post(`${BASE_URL}/api/auth/register`, {
        email,
        password,
        confirmPassword,
      });

      alert(res.data.message || "Registered successfully");
      navigate("/");
    } catch (err) {
      console.error("Register error:", err.response?.data);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  // Google Sign-In
  const handleGoogleLogin = async () => {
    if (googleLoading) return;
    setGoogleLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log(result.user);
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
          <h2>Create an account</h2>
          <form onSubmit={handleRegister}>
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
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn">
              Register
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
            Already have an account? <Link to="/">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
