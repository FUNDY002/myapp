// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  // ✅ รองรับทั้งสองแบบ: มี children หรือใช้ <Outlet />
  return children ? <>{children}</> : <Outlet />;
}
