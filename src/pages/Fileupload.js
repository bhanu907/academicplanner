import React, { useState } from "react";
export default function FileUpload() {
  const [file, setFile] = useState(null);
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };
  return (
    <div className="flex flex-col items-center">
      {" "}
      {/* Small rectangular upload box */}{" "}
      <label className="w-32 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-200 transition">
        {" "}
        <span className="text-blue-600 font-medium text-sm">Upload</span>{" "}
        <input
          type="file"
          className="hidden"
          onChange={handleFileChange}
        />{" "}
      </label>{" "}
      {/* Show file name */}{" "}
      {file && (
        <p className="mt-2 text-green-600 text-sm font-medium text-center">
          {" "}
          ✅ {file.name}{" "}
        </p>
      )}{" "}
    </div>
  );
}
