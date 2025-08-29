// src/components/__tests__/ProtectedRoute.test.jsx
import React from "react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import ProtectedRoute from "../ProtectedRoute";

beforeEach(() => {
  localStorage.clear();
});

test("ไม่มี token → เด้งไปหน้า login", async () => {
  render(
    <MemoryRouter initialEntries={["/home"]}>
      <Routes>
        <Route path="/login" element={<div>LOGIN PAGE</div>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<div>HOME PAGE</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
  expect(await screen.findByText(/LOGIN PAGE/i)).toBeInTheDocument();
});

test("มี token → เข้า /home ได้", () => {
  localStorage.setItem("token", "t");
  render(
    <MemoryRouter initialEntries={["/home"]}>
      <Routes>
        <Route path="/login" element={<div>LOGIN PAGE</div>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<div>HOME PAGE</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
  expect(screen.getByText(/HOME PAGE/i)).toBeInTheDocument();
});
