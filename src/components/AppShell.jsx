import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Button,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { Link as RouterLink, Outlet, useNavigate } from "react-router-dom";

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  const handleLogout = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } catch {}
    navigate("/login", { replace: true });
  };

  return (
    <Box>
      <AppBar position="sticky" color="primary" elevation={0}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="เปิดเมนู"
            onClick={openDrawer}
          >
            <MenuRoundedIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            MediCare
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<LogoutRoundedIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer open={open} onClose={closeDrawer}>
        <Box sx={{ width: 280 }} role="presentation" onClick={closeDrawer} onKeyDown={closeDrawer}>
          <List>
            <ListItemButton component={RouterLink} to="/" onClick={closeDrawer}>
              <ListItemIcon><HomeRoundedIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>

            <ListItemButton component={RouterLink} to="/doctors" onClick={closeDrawer}>
              <ListItemIcon><SearchRoundedIcon /></ListItemIcon>
              <ListItemText primary="ค้นหาแพทย์" />
            </ListItemButton>

            <ListItemButton component={RouterLink} to="/appointments" onClick={closeDrawer}>
              <ListItemIcon><EventAvailableRoundedIcon /></ListItemIcon>
              <ListItemText primary="จองนัด" />
            </ListItemButton>

            <ListItemButton component={RouterLink} to="/my-appointments" onClick={closeDrawer}>
              <ListItemIcon><EventNoteRoundedIcon /></ListItemIcon>
              <ListItemText primary="นัดของฉัน" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ p: 2 }}>
        {children ?? <Outlet />}
      </Box>
    </Box>
  );
}
