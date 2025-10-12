// src/App.jsx
import React, { useState } from "react";
import { healthCheck } from "./api";
import FileUpload from "./components/FileUpload";
import WebcamCapture from "./components/WebcamCapture";

function App() {
  const [status, setStatus] = useState("Click ‘Check Backend Health’ to test.");
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    try {
      const res = await healthCheck();
      setStatus("✅ Backend OK: " + JSON.stringify(res.data));
    } catch (error) {
      setStatus("❌ Error: " + (error.message || "Cannot reach backend"));
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f6f8fa",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "#0f62fe" }}>GuardianX Frontend</h1>

      {/* Backend health check */}
      <button
        onClick={handleCheck}
        style={{
          backgroundColor: "#0f62fe",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Check Backend Health
      </button>

      <p style={{ margin: "15px 0" }}>{status}</p>

      {/* Image Upload */}
      <FileUpload onResult={setResult} />

      {/* Webcam Capture */}
      <WebcamCapture onResult={setResult} />

      {/* Display Detection Results */}
      {result && (
        <div
          style={{
            backgroundColor: "white",
            padding: "15px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            maxWidth: "600px",
          }}
        >
          <h3>Detection Result (JSON)</h3>
          <pre
            style={{
              fontSize: "14px",
              backgroundColor: "#f0f0f0",
              padding: "10px",
              borderRadius: "6px",
              overflowX: "auto",
            }}
          >
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;



