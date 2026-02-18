import React, { useEffect, useState, useRef } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { FiBell } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import "./Layout.css";

export default function Layout() {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // FETCH NOTIFICATIONS
  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "https://smart-academic-planner-backend-1.onrender.com/api/notifications",
        {
          headers: {
            Authorization: token, // 🔥 REQUIRED
          },
        },
      );

      const data = await res.json();
      setNotifications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setNotifications([]);
    }
  };

  const clearNotifications = async () => {
    try {
      const token = localStorage.getItem("token");

      await fetch(
        "https://smart-academic-planner-backend-1.onrender.com/api/notifications",
        {
          method: "DELETE",
          headers: {
            Authorization: token, // 🔥 REQUIRED
          },
        },
      );

      setNotifications([]);
      setShowNotifications(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">Smart Academic Planner</div>
        <nav className="menu">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/upload">Upload</Link>
          <Link to="/uploaded">Uploaded</Link>
          <Link to="/calendar">Calendar</Link>
          <Link to="/qa">Q&A</Link>
          <Link to="/settings">Settings</Link>
        </nav>
        <button className="logout" onClick={logout}>
          Logout
        </button>
      </aside>

      <div className="main">
        <header className="topbar">
          <div
            className="icons"
            ref={dropdownRef}
            style={{ position: "relative" }}
          >
            {/* 🔔 BELL */}
            <FiBell
              className="icon clickable"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowAccountMenu(false);
              }}
            />

            {/* 🔴 BADGE */}
            {notifications.length > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "42px",
                  background: "red",
                  color: "white",
                  borderRadius: "50%",
                  fontSize: "11px",
                  padding: "2px 6px",
                  fontWeight: "bold",
                }}
              >
                {notifications.length}
              </span>
            )}

            {/* NOTIFICATION DROPDOWN */}
            {showNotifications && (
              <div className="notification-dropdown">
                {notifications.length === 0 ? (
                  <p>No notifications</p>
                ) : (
                  notifications.map((n) => <p key={n._id}>{n.message}</p>)
                )}
                {notifications.length > 0 && (
                  <button className="clear-btn" onClick={clearNotifications}>
                    Clear All
                  </button>
                )}
              </div>
            )}

            {/* ACCOUNT */}
            <FaUserCircle
              className="icon clickable"
              onClick={() => {
                setShowAccountMenu(!showAccountMenu);
                setShowNotifications(false);
              }}
            />

            {showAccountMenu && (
              <div className="notification-dropdown">
                <p onClick={() => navigate("/account")}>View Account</p>
                <p onClick={logout}>Logout</p>
              </div>
            )}
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
