// src/components/WebcamCapture.jsx
import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import { detectImage } from "../api";

export default function WebcamCapture({ onResult }) {
  const webcamRef = useRef(null);
  const [status, setStatus] = useState("Ready for live capture...");
  const [imageSrc, setImageSrc] = useState(null);

  // Capture current webcam frame as image
  const capture = async () => {
    const image = webcamRef.current.getScreenshot();
    setImageSrc(image); // show captured preview

    try {
      setStatus("⏳ Detecting PPE...");
      // Convert data URL (base64) to blob
      const response = await fetch(image);
      const blob = await response.blob();

      const formData = new FormData();
      formData.append("image", blob, "capture.png");

      const result = await detectImage(formData);
      setStatus("✅ Detection complete!");
      onResult(result.data);
    } catch (err) {
      console.error(err);
      setStatus("❌ Error: " + (err.message || "Failed to detect"));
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
      <h2>Live Webcam PPE Detection</h2>
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/png"
        style={{
          width: "100%",
          borderRadius: "10px",
          border: "2px solid #0f62fe",
        }}
      />
      <br />
      <button
        onClick={capture}
        style={{
          backgroundColor: "#0f62fe",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Capture & Detect
      </button>
      <p style={{ marginTop: "10px" }}>{status}</p>

      {imageSrc && (
        <div style={{ marginTop: "15px" }}>
          <h3>Captured Image</h3>
          <img
            src={imageSrc}
            alt="Captured frame"
            style={{ width: "100%", borderRadius: "10px" }}
          />
        </div>
      )}
    </div>
  );
}
