// src/pages/DoctorSearchPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation, Link as RouterLink } from "react-router-dom";
import { searchDoctors } from "../services/api";
import {
  Container, TextField, Button, Grid, Card, CardContent, CardActions,
  Typography, CircularProgress, Stack, ToggleButton, ToggleButtonGroup,
  Chip, Rating, FormControl, InputLabel, Select, MenuItem, Pagination, Tooltip
} from "@mui/material";
import VerifiedUserRounded from "@mui/icons-material/VerifiedUserRounded";

const CAT_OPTIONS = [
  { value: "", label: "ทั้งหมด" },
  { value: "internal", label: "อายุรแพทย์" },
  { value: "ophthalmology", label: "จักษุแพทย์" },
  { value: "psychiatry", label: "จิตแพทย์" },
];

const PAGE_SIZE = 6;

export default function DoctorSearchPage() {
  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("rating_desc"); // rating_desc | fee_asc | exp_desc | name_asc
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  const navigate = useNavigate();
  const location = useLocation();

  // โหลดข้อมูลจาก API
  const load = async (kw = "", cat = "") => {
    setLoading(true);
    setError("");
    try {
      const res = await searchDoctors((kw || "").trim(), cat || "");
      setDoctors(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError("โหลดรายชื่อแพทย์ไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  };

  // ครั้งแรก: รับ presetCategory จากหน้า Home แล้วโหลด
  useEffect(() => {
    const preset = location.state?.presetCategory;
    if (typeof preset === "string") {
      setCategory(preset);
      setPage(1);
      load("", preset);
    } else {
      load("", "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ควบคุม debounce เมื่อพิมพ์ keyword
  useEffect(() => {
    const t = setTimeout(() => setDebouncedKeyword(keyword), 350);
    return () => clearTimeout(t);
  }, [keyword]);

  // เมื่อ debouncedKeyword หรือ category เปลี่ยน → auto search
  useEffect(() => {
    // ข้ามรอบแรกที่ยังไม่เคย load ก็ได้ แต่ที่นี่ load ไปแล้วด้านบน
    setPage(1);
    load(debouncedKeyword, category);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedKeyword, category]);

  const handleSearchClick = () => {
    setPage(1);
    load(keyword, category);
  };

  const handleClear = () => {
    setKeyword("");
    setCategory("");
    setSortBy("rating_desc");
    setPage(1);
    load("", "");
  };

  // จัดเรียงผลลัพธ์
  const sorted = useMemo(() => {
    const list = [...doctors];
    switch (sortBy) {
      case "fee_asc":
        list.sort((a, b) => (a.fee ?? Number.MAX_SAFE_INTEGER) - (b.fee ?? Number.MAX_SAFE_INTEGER));
        break;
      case "exp_desc":
        list.sort((a, b) => (b.experienceYears ?? 0) - (a.experienceYears ?? 0));
        break;
      case "name_asc":
        list.sort((a, b) => (a.name || "").localeCompare(b.name || "", "th"));
        break;
      case "rating_desc":
      default:
        list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
    }
    return list;
  }, [doctors, sortBy]);

  // แบ่งหน้า
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paged = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return sorted.slice(start, start + PAGE_SIZE);
  }, [sorted, page]);

  const onCategoryChange = (_, v) => {
    setCategory(v ?? "");
    setPage(1);
  };

  const onSortChange = (e) => {
    setSortBy(e.target.value);
    setPage(1);
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h5" sx={{ mb: 2 }} color="primary.dark">
        ค้นหาแพทย์
      </Typography>

      {/* Filter bar */}
      <Stack spacing={1.5} sx={{ mb: 2 }}>
        {/* Category */}
        <ToggleButtonGroup
          value={category}
          exclusive
          onChange={onCategoryChange}
          color="primary"
          sx={{ flexWrap: "wrap" }}
        >
          {CAT_OPTIONS.map((c) => (
            <ToggleButton key={c.value} value={c.value} sx={{ mr: 1, mb: 1 }}>
              {c.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        {/* Search + Sort */}
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "center" }}>
          <TextField
            fullWidth
            placeholder="ค้นหาชื่อแพทย์/สาขา/โรงพยาบาล เช่น กิตติ, cataract, MediCare"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
          />
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel id="sort-label">เรียงตาม</InputLabel>
            <Select
              labelId="sort-label"
              label="เรียงตาม"
              value={sortBy}
              onChange={onSortChange}
            >
              <MenuItem value="rating_desc">เรตติ้งสูง → ต่ำ</MenuItem>
              <MenuItem value="fee_asc">ค่าบริการต่ำ → สูง</MenuItem>
              <MenuItem value="exp_desc">ประสบการณ์มาก → น้อย</MenuItem>
              <MenuItem value="name_asc">ชื่อ (ก-ฮ)</MenuItem>
            </Select>
          </FormControl>
          <Button onClick={handleSearchClick}>Search</Button>
          <Button variant="outlined" color="secondary" onClick={handleClear}>
            Clear
          </Button>
        </Stack>
      </Stack>

      {/* States */}
      {loading && (
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
          <CircularProgress size={22} />
          <Typography>กำลังโหลด...</Typography>
        </Stack>
      )}
      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}
      {!loading && !error && (
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          พบแพทย์ทั้งหมด {doctors.length} รายการ
        </Typography>
      )}

      {/* Cards */}
      <Grid container spacing={2}>
        {paged.map((doc) => (
          <Grid item xs={12} sm={6} md={4} key={doc.id}>
            <Card>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <Typography variant="h6" fontWeight={700} noWrap>
                    {doc.name}
                  </Typography>
                  {doc.license?.issuer && (
                    <Tooltip title={`ยืนยันโดย ${doc.license.issuer}${doc.license.status ? ` • ${doc.license.status}` : ""}`}>
                      <VerifiedUserRounded fontSize="small" color="primary" />
                    </Tooltip>
                  )}
                </Stack>

                <Typography color="text.secondary" noWrap>
                  {doc.specialty} • {doc.hospital}
                </Typography>

                <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, flexWrap: "wrap" }}>
                  <Rating precision={0.1} value={Number(doc.rating || 0)} readOnly size="small" />
                  <Typography variant="body2" color="text.secondary">
                    {doc.rating?.toFixed?.(1) ?? doc.rating ?? "-"}
                  </Typography>
                  {doc.experienceYears != null && <Chip size="small" label={`${doc.experienceYears} ปี`} />}
                  {doc.fee != null && (
                    <Chip size="small" label={`${doc.fee}฿/ครั้ง`} color="secondary" variant="outlined" />
                  )}
                </Stack>

                <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
                  {(doc.languages || []).map((lg) => (
                    <Chip key={lg} size="small" label={lg} />
                  ))}
                </Stack>

                <Typography variant="body2" sx={{ mt: 1 }} color="text.secondary" noWrap>
                  {doc.bio}
                </Typography>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button onClick={() => navigate("/appointments", { state: { doctorId: doc.id } })}>
                  เลือกจอง
                </Button>
                <Button component={RouterLink} to={`/doctors/${doc.id}`} variant="outlined" color="secondary">
                  รายละเอียด
                </Button>
                {doc.license?.proofUrl && (
                  <Button
                    href={doc.license.proofUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="text"
                    color="secondary"
                  >
                    หลักฐาน
                  </Button>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Empty */}
      {!loading && !error && doctors.length === 0 && (
        <Typography sx={{ mt: 2 }}>ไม่พบแพทย์</Typography>
      )}

      {/* Pagination */}
      {!loading && doctors.length > 0 && (
        <Stack direction="row" justifyContent="center" sx={{ mt: 2 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, p) => setPage(p)}
            color="primary"
            shape="rounded"
          />
        </Stack>
      )}
    </Container>
  );
}
