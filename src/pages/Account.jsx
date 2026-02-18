import React, { useEffect, useRef, useState } from "react";

export default function Account() {
  const token = localStorage.getItem("token");
  const fileInputRef = useRef(null);

  const BASE_URL = "https://smart-academic-planner-backend-1.onrender.com";

  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    address: "",
    photo: "",
    email: "",
    createdAt: "",
  });

  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  // ================= LOAD PROFILE =================
  useEffect(() => {
    fetch(`${BASE_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setProfile({
          name: data.name || "",
          phone: data.phone || "",
          address: data.address || "",
          photo: data.photo || "",
          email: data.email,
          createdAt: data.createdAt,
        });
      });
  }, [token]);

  // ================= PHOTO (AVATAR ONLY) =================
  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile((p) => ({ ...p, photo: reader.result }));
      saveProfile({ ...profile, photo: reader.result });
    };
    reader.readAsDataURL(file);
  };

  // ================= SAVE =================
  const saveProfile = async (updated) => {
    setSaving(true);
    await fetch(`${BASE_URL}/api/auth/me`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updated),
    });
    setSaving(false);
    setEditing(null);
  };

  return (
    <div style={{ maxWidth: "720px" }}>
      <h2>My Account</h2>

      {/* PROFILE CARD */}
      <div style={card}>
        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          {/* AVATAR ONLY */}
          <div
            style={avatar}
            onClick={() => fileInputRef.current.click()}
            title="Change photo"
          >
            {profile.photo ? (
              <img src={profile.photo} alt="avatar" style={avatarImg} />
            ) : (
              <span style={{ fontSize: "12px", color: "#64748b" }}>
                Add photo
              </span>
            )}
            <div style={avatarHover}>Change</div>
          </div>

          {/* TRUE HIDDEN INPUT */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            style={{
              position: "absolute",
              opacity: 0,
              width: 0,
              height: 0,
              pointerEvents: "none",
            }}
          />

          <div>
            <div style={{ fontSize: "22px", fontWeight: 600 }}>
              {profile.name || "Your Name"}
            </div>
            <div style={{ color: "#475569" }}>{profile.email}</div>
          </div>
        </div>
      </div>

      {/* DETAILS */}
      <div style={card}>
        <Field
          label="Name"
          value={profile.name}
          editing={editing === "name"}
          onEdit={() => setEditing("name")}
          onChange={(v) => setProfile({ ...profile, name: v })}
          onSave={() => saveProfile(profile)}
        />

        <Field
          label="Contact Number"
          value={profile.phone}
          editing={editing === "phone"}
          onEdit={() => setEditing("phone")}
          onChange={(v) => setProfile({ ...profile, phone: v })}
          onSave={() => saveProfile(profile)}
        />

        <Field
          label="Address"
          value={profile.address}
          multiline
          editing={editing === "address"}
          onEdit={() => setEditing("address")}
          onChange={(v) => setProfile({ ...profile, address: v })}
          onSave={() => saveProfile(profile)}
        />

        {saving && (
          <div style={{ fontSize: "12px", color: "#2563eb" }}>
            Saving changes…
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= FIELD ================= */
function Field({ label, value, editing, multiline, onEdit, onChange, onSave }) {
  return (
    <div style={{ marginBottom: "14px" }}>
      <div style={{ fontSize: "13px", color: "#64748b" }}>{label}</div>

      {!editing ? (
        <div style={view} onClick={onEdit}>
          {value || <span style={{ color: "#94a3b8" }}>Click to add</span>}
        </div>
      ) : multiline ? (
        <textarea
          autoFocus
          rows={3}
          value={value}
          style={input}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onSave}
        />
      ) : (
        <input
          autoFocus
          value={value}
          style={input}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onSave}
        />
      )}
    </div>
  );
}

/* ================= STYLES ================= */
const card = {
  background: "#ffffff",
  padding: "22px",
  borderRadius: "18px",
  marginBottom: "18px",
  boxShadow: "0 18px 40px rgba(0,0,0,0.08)",
};

const avatar = {
  width: "110px",
  height: "110px",
  borderRadius: "50%",
  background: "#e5e7eb",
  cursor: "pointer",
  overflow: "hidden",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const avatarImg = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const avatarHover = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.45)",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  opacity: 0,
  transition: "opacity 0.25s",
};

const view = {
  padding: "11px",
  borderRadius: "12px",
  background: "#f8fafc",
  cursor: "pointer",
};

const input = {
  width: "100%",
  padding: "11px",
  borderRadius: "12px",
  border: "1px solid #22c55e",
  background: "#f0fdf4",
};
