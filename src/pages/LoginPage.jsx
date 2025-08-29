import * as React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postLogin } from "../services/api";
import {
  Box, Button, Card, CardContent, TextField, Typography,
  InputAdornment, IconButton, CircularProgress
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await postLogin(username.trim(), password);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/home");
    } catch {
      setError("เข้าสู่ระบบไม่สำเร็จ — ลองใช้ username: test / password: 1234");
    } finally {
      setLoading(false);
    }
  };

  const disabled = loading || !username.trim() || !password;

  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", px: 2,
      background: "linear-gradient(135deg,#DDF4E7 0%,#67C09033 45%,#12417011 100%)" }}>
      <Card sx={{ width: "100%", maxWidth: 420 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom color="primary.dark">
            เข้าสู่ระบบ MediCare
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            กรุณากรอกชื่อผู้ใช้และรหัสผ่านเพื่อเข้าใช้งาน
          </Typography>

          <form onSubmit={handleLogin}>
            <TextField label="Username" fullWidth sx={{ mb: 2 }}
              value={username} onChange={(e) => setUsername(e.target.value)} />

            <TextField label="Password" fullWidth sx={{ mb: 1.5 }}
              type={showPw ? "text" : "password"} value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{ endAdornment:
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPw(v => !v)} edge="end">
                    {showPw ? <VisibilityOff/> : <Visibility/>}
                  </IconButton>
                </InputAdornment>
              }}
            />

            {error && <Typography color="error" variant="body2" sx={{ mb: 1.5 }}>{error}</Typography>}

            <Button type="submit" fullWidth size="large" disabled={disabled}
              endIcon={loading ? <CircularProgress size={20}/> : null}>
              {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
            </Button>

            <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: "block" }}>
              Demo: <strong>test</strong> / <strong>1234</strong>
            </Typography>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
