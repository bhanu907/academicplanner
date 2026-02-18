import React, { useEffect, useState } from "react";

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("❌ TOKEN MISSING");
        return;
      }

      console.log("✅ TOKEN:", token);

      const res = await fetch("http://localhost:5000/api/notifications", {
        headers: {
          Authorization: token.trim(),
        },
      });

      const data = await res.json();
      console.log("🔔 DATA FROM API:", data);

      if (Array.isArray(data)) {
        setNotifications(data);
      } else {
        setNotifications([]);
      }
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const t = setInterval(fetchNotifications, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ position: "relative" }}>
      <span onClick={() => setOpen(!open)} style={{ cursor: "pointer" }}>
        🔔
      </span>

      {notifications.length > 0 && (
        <span
          style={{
            position: "absolute",
            top: "-5px",
            right: "-8px",
            background: "red",
            color: "white",
            borderRadius: "50%",
            fontSize: "10px",
            padding: "2px 5px",
          }}
        >
          {notifications.length}
        </span>
      )}

      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "20px",
            background: "white",
            border: "1px solid #ccc",
            padding: "8px",
            fontSize: "12px",
            zIndex: 999,
            width: "250px",
          }}
        >
          {notifications.length === 0 && <div>No notifications</div>}

          {notifications.map((n) => (
            <div key={n._id}>{n.message}</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
