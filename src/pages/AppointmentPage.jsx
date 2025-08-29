// src/pages/AppointmentPage.jsx
import React, { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  CircularProgress,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import { createAppointment, getMyAppointments, getDoctorById } from "../services/api";

const readUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function AppointmentPage() {
  const location = useLocation();
  const presetDoctorId = location?.state?.doctorId ?? "";
  const presetDoctorName = location?.state?.doctorName ?? "";

  const [doctorId, setDoctorId] = useState(String(presetDoctorId || ""));
  const [doctorName, setDoctorName] = useState(presetDoctorName || "");
  const [date, setDate] = useState(location?.state?.date || "");
  const [time, setTime] = useState(location?.state?.time || "");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const user = readUser() || { id: 1 };

  // ถ้ามี doctorId แต่ไม่มีชื่อ → ดึงชื่อจาก API (รองรับทั้งมาจาก state และพิมพ์เอง)
  useEffect(() => {
    const loadName = async () => {
      if (doctorId && !doctorName) {
        try {
          const res = await getDoctorById(doctorId);
          const d = res?.data;
          if (d?.name) setDoctorName(d.name);
        } catch {
          // เงียบไว้ ไม่ต้องล้มจอ
        }
      }
    };
    loadName();
  }, [doctorId, doctorName]);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getMyAppointments(user?.id);
      setList(Array.isArray(res?.data) ? res.data : []);
    } catch (e) {
      setError("โหลดรายการนัดไม่สำเร็จ");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!doctorId || !date || !time) {
      setError("กรุณากรอก Doctor ID, วันที่, และเวลา");
      alert("กรุณากรอก Doctor ID, วันที่, และเวลา"); // ให้ตรงกับเทสต์
      return;
    }
    setError("");
    try {
      await createAppointment({
        userId: user?.id ?? 1,
        doctorId: String(doctorId).trim(), // ส่งเป็น string ให้ตรงกับเทสต์
        date,
        time,
      });

      // เคลียร์เฉพาะฟิลด์ที่ผู้ใช้กรอกเอง
      if (!presetDoctorId) {
        setDoctorId("");
        setDoctorName("");
      }
      setDate("");
      setTime("");

      await fetchAppointments();
    } catch (e) {
      setError("จองไม่สำเร็จ");
      console.error(e);
    }
  };

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        จองนัดหมาย
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={2} sx={{ mb: 2 }}>
          {doctorId ? (
            // มี doctorId → โชว์ชื่อหมอแบบอ่านอย่างเดียว
            <TextField
              label="แพทย์"
              value={doctorName ? `${doctorName} (ID: ${doctorId})` : `ID: ${doctorId}`}
              InputProps={{ readOnly: true }}
            />
          ) : (
            // ไม่มี doctorId จาก state → ให้พิมพ์ได้
            <TextField
              label="Doctor ID"
              value={doctorId}
              onChange={(e) => {
                setDoctorId(e.target.value);
                setDoctorName(""); // รีเซ็ตชื่อเพื่อให้โหลดใหม่ถ้าต้องการ
              }}
              helperText="ถ้ามาจากหน้าหมอ ระบบจะแสดงชื่อให้อัตโนมัติ"
            />
          )}

          <TextField
            label="วันที่"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="เวลา"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
          <Button type="submit" variant="contained" disabled={loading}>
            จอง
          </Button>
        </Stack>
      </form>

      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        รายการนัดของฉัน
      </Typography>
      {error && <Typography color="error">{error}</Typography>}

      {loading ? (
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
          <CircularProgress size={22} />
          <Typography>กำลังโหลด...</Typography>
        </Stack>
      ) : null}

      {!loading && !error && list.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          ยังไม่มีรายการนัด
        </Typography>
      ) : null}

      <List>
        {list.map((a, idx) => (
          <React.Fragment key={a.id ?? idx}>
            <ListItemButton>
              <ListItemText
                primary={`Doctor: ${a.doctorName ?? a.doctor ?? a.doctorId ?? ""}`}
                secondary={`Date: ${a.date}${a.time ? ` • Time: ${a.time}` : ""}`}
              />
            </ListItemButton>
            {idx < list.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </List>
    </Container>
  );
}
