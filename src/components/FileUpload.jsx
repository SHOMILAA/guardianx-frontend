// src/components/FileUpload.jsx
import React, { useState } from "react";
import { detectImage } from "../api";

export default function FileUpload({ onResult }) {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("Choose an image to upload");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setStatus("⚠️ Please select a file first.");
      return;
    }
    const formData = new FormData();
    formData.append("image", file);

    try {
      setStatus("⏳ Uploading and detecting...");
      const response = await detectImage(formData);
      setStatus("✅ Detection complete!");
      onResult(response.data); // Send result to parent
    } catch (error) {
      console.error(error);
      setStatus("❌ Error: " + (error.message || "upload failed"));
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginBottom: "20px",
      }}
    >
      <h2>Select Image for PPE Detection</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <br /><br />
      <button
        onClick={handleUpload}
        style={{
          backgroundColor: "#0f62fe",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Upload & Detect
      </button>
      <p style={{ marginTop: "10px" }}>{status}</p>
    </div>
  );
}
