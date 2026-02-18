import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Auth
import LoginForm from "./pages/LoginForm";
import RegisterForm from "./pages/RegisterForm";

// Layout + Pages
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Uploaded from "./pages/Uploaded";
import Calendar from "./pages/Calendar";
import { AuthProvider } from "./context/AuthContext";
import QAPage from "./pages/QAPage";
import Settings from "./pages/Settings";
import Account from "./pages/Account";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Apply theme globally
    document.documentElement.setAttribute("data-theme", theme);

    // Expose setter for Settings page
    window.setAppTheme = setTheme;
  }, [theme]);

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />

        {/* Protected layout routes */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/uploaded" element={<Uploaded />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/qa" element={<QAPage />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/account" element={<Account />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
