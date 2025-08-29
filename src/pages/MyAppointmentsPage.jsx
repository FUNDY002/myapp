import React, { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import { getMyAppointments } from "../services/api";

const readUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function MyAppointmentsPage() {
  const [list, setList] = useState([]);
  const [error, setError] = useState("");
  const user = readUser() || { id: 1 };

  const fetchData = useCallback(async () => {
    setError("");
    try {
      const res = await getMyAppointments(user?.id);
      setList(Array.isArray(res?.data) ? res.data : []);
    } catch (e) {
      setError("โหลดรายการนัดไม่สำเร็จ");
      console.error(e);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        นัดของฉัน
      </Typography>
      {error && <Typography color="error">{error}</Typography>}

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
