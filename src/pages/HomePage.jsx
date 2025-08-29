// src/pages/HomePage.jsx
import React from "react";
import {
  Box, Typography, Grid, Card, CardContent, CardActions, Button, Chip, Stack
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function readUserSafe() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function HomePage() {
  const navigate = useNavigate();
  const user = readUserSafe();

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: "#67C090",
          color: "#124170",
          borderRadius: 3,
          p: { xs: 3, md: 5 },
          mb: 3,
          background:
            "linear-gradient(135deg, rgba(103,192,144,0.3), rgba(18,65,112,0.15))",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700, color: "#124170" }}>
          สวัสดี{user?.username ? `, ${user.username}` : ""} 👋
        </Typography>
        <Typography sx={{ mt: 1, color: "#124170" }}>
          ยินดีต้อนรับสู่ระบบจองคิว MediCare — ค้นหาแพทย์และจองคิวได้ในไม่กี่คลิก
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
          <Chip label="ปลอดภัย" />
          <Chip label="รวดเร็ว" />
          <Chip label="บุคลากรมืออาชีพ" />
        </Stack>
        <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
          <Button variant="contained" onClick={() => navigate("/doctors")}>
            ค้นหาแพทย์
          </Button>
          <Button variant="outlined" color="secondary" onClick={() => navigate("/my-appointments")}>
            ดูนัดของฉัน
          </Button>
        </Stack>
      </Box>

      {/* Quick Actions / แนะนำ */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>ค้นหาแพทย์ตามสาขา</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                อายุรแพทย์ • จักษุแพทย์ • จิตแพทย์
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
                <Chip label="อายุรกรรม" onClick={() => navigate("/doctors")} />
                <Chip label="จักษุ" onClick={() => navigate("/doctors")} />
                <Chip label="จิตเวช" onClick={() => navigate("/doctors")} />
              </Stack>
            </CardContent>
            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button onClick={() => navigate("/doctors")}>ไปที่ค้นหาแพทย์</Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>จองคิวออนไลน์</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                เลือกแพทย์ วันที่ และเวลา ได้ทันที
              </Typography>
            </CardContent>
            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button onClick={() => navigate("/appointments")}>เริ่มจองคิว</Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>ติดตามนัดหมาย</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                ดูรายการนัด ปรับเวลาหรือยกเลิกได้
              </Typography>
            </CardContent>
            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button onClick={() => navigate("/my-appointments")}>ดูนัดของฉัน</Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
