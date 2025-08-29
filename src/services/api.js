// src/services/api.js
import axios from "axios";
export const API = process.env.REACT_APP_API_URL || "http://localhost:3001";

// ✅ เพิ่ม specialty ให้ตรงกับเทสต์
export const searchDoctors = (keyword = "", category = "") => {
  const params = {};
  if (keyword) {
    params.q = keyword;
    params.specialty = keyword; // << สำคัญ
  }
  if (category) params.category = category;
  return axios.get(`${API}/doctors`, { params });
};

export const getDoctorById = (id) => axios.get(`${API}/doctors/${id}`);
export const postLogin = (username, password) =>
  axios.post(`${API}/login`, { username, password });

export const getMyAppointments = (userId) =>
  axios.get(`${API}/appointments`, { params: { userId } });

export const postAppointment = (payload) =>
  axios.post(`${API}/appointments`, payload);

// ✅ เผื่อหน้า AppointmentPage ใช้ชื่อ createAppointment
export const createAppointment = (payload) => postAppointment(payload);

export const deleteAppointment = (id) =>
  axios.delete(`${API}/appointments/${id}`);
