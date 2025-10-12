// src/api.js
import axios from "axios";

// 1️⃣  Load environment variables from your .env.local file
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const apiKey = import.meta.env.VITE_API_KEY || "";
const apiKeyHeader = import.meta.env.VITE_API_KEY_HEADER || "Authorization";

// 2️⃣  Create an Axios client (reusable HTTP helper)
const client = axios.create({
  baseURL,        // backend base URL
  timeout: 20000, // 20 seconds timeout
});

// 3️⃣  Add your API key to every request automatically
client.interceptors.request.use((config) => {
  if (apiKey) {
    if (apiKeyHeader.toLowerCase() === "authorization") {
      config.headers["Authorization"] = `Bearer ${apiKey}`;
    } else {
      config.headers[apiKeyHeader] = apiKey;
    }
  }
  return config;
});

// 4️⃣  Check backend health
export async function healthCheck() {
  return client.get("/health");
}

// 5️⃣  Upload image for PPE detection
export async function detectImage(formData) {
  return client.post("/v1/detect", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

// 6️⃣  Export client for optional use elsewhere
export default client;
