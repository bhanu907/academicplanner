import React from "react";

export default function Settings() {
  const setTheme = window.setAppTheme;

  return (
    <div style={{ maxWidth: "500px" }}>
      <h2>Settings</h2>

      <div
        style={{
          background: "var(--card)",
          padding: "16px",
          borderRadius: "12px",
          marginTop: "16px",
        }}
      >
        <h4>Theme</h4>

        <div style={{ display: "flex", gap: "12px", marginTop: "10px" }}>
          <button onClick={() => setTheme("light")} style={btn}>
            ☀️ Light Mode
          </button>

          <button onClick={() => setTheme("dark")} style={btn}>
            🌙 Dark Mode
          </button>
        </div>
      </div>
    </div>
  );
}

const btn = {
  padding: "10px 16px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  fontSize: "14px",
};
