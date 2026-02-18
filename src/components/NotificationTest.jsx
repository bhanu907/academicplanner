import React, { useEffect, useState } from "react";

const NotificationTest = () => {
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = () => {
    fetch("http://localhost:5000/api/notifications", {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Notifications from backend:", data);
        setNotifications(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notifications</h2>

      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        notifications.map((n) => <p key={n._id}>{n.message}</p>)
      )}
    </div>
  );
};

export default NotificationTest;
