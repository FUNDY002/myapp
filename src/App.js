// src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import AppShell from "./components/AppShell";

import HomePage from "./pages/HomePage";
import DoctorSearchPage from "./pages/DoctorSearchPage";
import DoctorDetailPage from "./pages/DoctorDetailPage";
import AppointmentPage from "./pages/AppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* หน้า Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* กลุ่มหน้า Protected ทั้งหมด */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          {/* เส้นทางลูกใช้แบบ relative */}
          <Route index element={<HomePage />} />
          <Route path="doctors" element={<DoctorSearchPage />} />
          <Route path="doctors/:id" element={<DoctorDetailPage />} />
          <Route path="appointments" element={<AppointmentPage />} />
          <Route path="my-appointments" element={<MyAppointmentsPage />} />
        </Route>

        {/* 404 -> กลับบ้าน */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
