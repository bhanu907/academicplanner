import React from "react";
import { FiBell } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./TopBar.css";

export default function TopBar({
  notifications,
  showNotifications,
  setShowNotifications,
  fetchNotifications,
}) {
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="topbar-right">
        {/* 🔔 Bell */}
        <div className="icon-wrapper">
          <FiBell
            className="icon"
            title="Notifications"
            onClick={() => {
              fetchNotifications();
              setShowNotifications(!showNotifications);
            }}
          />

          {notifications.length > 0 && (
            <span className="badge">{notifications.length}</span>
          )}

          {showNotifications && (
            <div className="dropdown">
              {notifications.length === 0 ? (
                <p>No notifications</p>
              ) : (
                notifications.map((n) => <p key={n._id}>{n.message}</p>)
              )}
            </div>
          )}
        </div>

        {/* 👤 Account */}
        <FaUserCircle
          className="icon"
          title="Account"
          onClick={() => navigate("/account")}
        />
      </div>
    </header>
  );
}
