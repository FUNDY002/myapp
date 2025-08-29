import React from "react";
import { AppBar, Toolbar, Typography, Button, Stack } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const logout = () => { localStorage.clear(); navigate("/"); };

  return (
    <AppBar position="sticky" color="primary" elevation={0}>
      <Toolbar sx={{ px: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>
          MediCare
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button color="inherit" component={RouterLink} to="/home">Home</Button>
          <Button color="inherit" component={RouterLink} to="/doctors">Doctors</Button>
          <Button color="inherit" component={RouterLink} to="/appointments">Book</Button>
          <Button color="inherit" component={RouterLink} to="/my-appointments">My Appointments</Button>
          <Button color="secondary" onClick={logout}>Logout</Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
