import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// --- mock services/api ให้ไม่ยิงของจริง ---
jest.mock("../../services/api", () => ({
  getMyAppointments: jest.fn().mockResolvedValue({ data: [] }),
  createAppointment: jest.fn().mockResolvedValue({ data: { id: 1 } }),
}));

// mock user ใน localStorage
beforeEach(() => {
  window.localStorage.setItem("user", JSON.stringify({ id: 1, username: "test" }));
});

import { getMyAppointments, createAppointment } from "../../services/api";
import AppointmentPage from "../AppointmentPage";

test("validate: ต้องกรอก Doctor ID, วันที่, เวลา", async () => {
  render(
    <MemoryRouter>
      <AppointmentPage />
    </MemoryRouter>
  );

  // โหลดนัดของฉันถูกเรียก
  await waitFor(() => expect(getMyAppointments).toHaveBeenCalled());

  // ยังไม่กรอกอะไรแล้วกด "จอง" -> ควร alert
  const spy = jest.spyOn(window, "alert").mockImplementation(() => {});
  fireEvent.click(screen.getByRole("button", { name: /จอง/i }));
  expect(spy).toHaveBeenCalled();
  spy.mockRestore();
});

test("กรอกครบ -> เรียก createAppointment ด้วยข้อมูลถูกต้อง", async () => {
  render(
    <MemoryRouter>
      <AppointmentPage />
    </MemoryRouter>
  );

  await waitFor(() => expect(getMyAppointments).toHaveBeenCalled());

  fireEvent.change(screen.getByLabelText(/Doctor ID/i), { target: { value: "3" } });
  fireEvent.change(screen.getByLabelText(/วันที่/i), { target: { value: "2025-08-30" } });
  fireEvent.change(screen.getByLabelText(/เวลา/i), { target: { value: "09:30" } });

  fireEvent.click(screen.getByRole("button", { name: /จอง/i }));

  await waitFor(() =>
    expect(createAppointment).toHaveBeenCalledWith({
      userId: 1,
      doctorId: "3",
      date: "2025-08-30",
      time: "09:30",
    })
  );
});
