// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// ✅ dev-only: ล้าง token/user ค้าง เพื่อให้เข้า /login ทุกครั้งที่รัน npm start
if (process.env.NODE_ENV === "development") {
  try {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  } catch {}
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
