// src/services/__tests__/api.test.js
import axios from "axios";
import {
  searchDoctors,
  getDoctorById,
  postAppointment,
  postLogin,
} from "../../services/api";

jest.mock("axios");

const API = process.env.REACT_APP_API_URL || "http://localhost:3001";

beforeEach(() => {
  jest.clearAllMocks();
});

test("searchDoctors ส่งพารามิเตอร์ถูก", async () => {
  axios.get.mockResolvedValue({ data: [] });
  await searchDoctors("abc", "internal");
  expect(axios.get).toHaveBeenCalledWith(`${API}/doctors`, {
    params: { q: "abc", category: "internal", specialty: "abc" },
  });
});

test("getDoctorById ใช้ /doctors/:id", async () => {
  axios.get.mockResolvedValue({ data: {} });
  await getDoctorById(5);
  expect(axios.get).toHaveBeenCalledWith(`${API}/doctors/5`);
});

test("postAppointment ยิง /appointments", async () => {
  axios.post.mockResolvedValue({ data: { id: 10 } });
  await postAppointment({ userId: 1, doctorId: 2, date: "2025-09-01", time: "10:00" });
  expect(axios.post).toHaveBeenCalledWith(`${API}/appointments`, {
    userId: 1, doctorId: 2, date: "2025-09-01", time: "10:00",
  });
});

test("postLogin ยิง /login", async () => {
  axios.post.mockResolvedValue({ data: { token: "xxx" } });
  await postLogin("u", "p");
  expect(axios.post).toHaveBeenCalledWith(`${API}/login`, { username: "u", password: "p" });
});
