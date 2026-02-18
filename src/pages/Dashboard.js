import React, { useEffect, useState } from "react";
import NotificationTest from "../components/NotificationTest";

export default function Dashboard() {
  const [files, setFiles] = useState([]);

  const BASE_URL = "https://smart-academic-planner-backend-1.onrender.com";

  useEffect(() => {
    fetch(`${BASE_URL}/api/files`, {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setFiles(Array.isArray(data) ? data.slice(0, 5) : []))
      .catch(() => setFiles([]));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>

      <section>
        <h2>Recent Uploads</h2>
        <table>
          <thead>
            <tr>
              <th>File Name</th>
              <th>Upload Date</th>
            </tr>
          </thead>
          <tbody>
            {files.length === 0 ? (
              <tr>
                <td colSpan="2">No uploads yet</td>
              </tr>
            ) : (
              files.map((file) => (
                <tr key={file._id}>
                  <td>{file.name}</td>
                  <td>{new Date(file.uploadedAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
