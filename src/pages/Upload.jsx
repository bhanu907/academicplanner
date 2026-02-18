import React, { useRef } from "react";
import "./Upload.css";

export default function UploadSection() {
  const inputRef = useRef(null);

  const BASE_URL = "https://smart-academic-planner-backend-1.onrender.com";

  const handleFileChange = async (e) => {
    const selectedFiles = Array.from(e.target.files);

    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("files", file);
    });

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/api/files`, {
        method: "POST",
        headers: {
          Authorization: token,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Upload failed");
        return;
      }

      alert(`${data.length} file(s) uploaded successfully!`);

      // 🔥 VERY IMPORTANT → notify bell to refresh
      localStorage.setItem("filesUpdated", Date.now());
    } catch (err) {
      console.error(err);
      alert("Upload failed!");
    }
  };

  return (
    <div className="upload-page-container">
      <div className="upload-cloud-wrapper">
        <div className="upload-cloud" onClick={() => inputRef.current.click()}>
          Upload
        </div>

        <input
          ref={inputRef}
          type="file"
          className="hidden-file-input"
          onChange={handleFileChange}
          multiple
        />
      </div>
    </div>
  );
}
