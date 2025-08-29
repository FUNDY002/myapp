// src/pages/DoctorDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDoctorById } from "../services/api";
import {
  Container, Card, CardContent, Typography, Button, CircularProgress, Stack,
  Chip, Rating, Divider
} from "@mui/material";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";

export default function DoctorDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await getDoctorById(id);
        setDoc(res.data);
      } catch {
        setError("ไม่พบข้อมูลแพทย์");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Container sx={{ py: 4 }}><CircularProgress /></Container>;
  if (error) return <Container sx={{ py: 4 }}><Typography color="error">{error}</Typography></Container>;
  if (!doc) return null;

  const goBookSlot = (slot) => {
    // slot รูปแบบ "YYYY-MM-DD HH:mm"
    const [date, time] = slot.split(" ");
    navigate("/appointments", { state: { doctorId: doc.id, date, time } });
  };

  return (
    <Container sx={{ py: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" fontWeight={700} color="primary.dark">{doc.name}</Typography>
          <Typography color="text.secondary" sx={{ mb: 1 }}>
            {doc.specialty} • {doc.hospital}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Rating precision={0.1} value={Number(doc.rating || 0)} readOnly />
            <Typography>{doc.rating?.toFixed?.(1) ?? doc.rating}</Typography>
            <Chip label={`${doc.experienceYears} ปีประสบการณ์`} />
            <Chip label={`${doc.fee}฿/ครั้ง`} color="secondary" variant="outlined" />
          </Stack>

          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", mb: 2 }}>
            {(doc.languages || []).map((lg) => <Chip key={lg} label={lg} variant="outlined" />)}
          </Stack>

          <Typography sx={{ mb: 2 }}>{doc.bio}</Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6" sx={{ mb: 1 }}><ScheduleRounded sx={{ mr: 1 }} />เวลาที่ว่าง</Typography>
          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
            {(doc.availableSlots || []).map((slot) => (
              <Button key={slot} variant="outlined" color="secondary" onClick={() => goBookSlot(slot)}>
                {slot}
              </Button>
            ))}
            {(doc.availableSlots || []).length === 0 && <Typography color="text.secondary">ยังไม่มี slot ว่าง</Typography>}
          </Stack>

          <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
            <Button onClick={() => navigate("/appointments", { state: { doctorId: doc.id } })}>
              จองแบบระบุวันเวลาเอง
            </Button>
            <Button variant="outlined" color="secondary" onClick={() => navigate(-1)}>
              กลับ
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
