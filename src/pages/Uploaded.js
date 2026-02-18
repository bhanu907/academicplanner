import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Uploaded() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const BASE_URL = "https://smart-academic-planner-backend-1.onrender.com";

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/api/files`, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });
      setFiles(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load uploaded documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const deleteFile = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/api/files/${id}`, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });
      fetchFiles();
    } catch (err) {
      console.error(err);
      alert("Delete failed. Please try again.");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Uploaded Documents</h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && files.length === 0 && <p>No uploaded documents</p>}

      {files.map((file) => (
        <div
          key={file._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: 10,
            borderBottom: "1px solid #ccc",
          }}
        >
          <span>{file.name}</span>

          <button onClick={() => deleteFile(file._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
