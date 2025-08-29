import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { waitForElementToBeRemoved } from "@testing-library/react";

// ดัก useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");
  return { ...actual, useNavigate: () => mockNavigate };
});

// mock API (factory เป็น fn)
jest.mock("../../services/api", () => ({
  getDoctorById: jest.fn(),
}));

import { MemoryRouter, Routes, Route } from "react-router-dom";
import DoctorDetailPage from "../DoctorDetailPage";
import { getDoctorById } from "../../services/api";

beforeEach(() => {
  jest.clearAllMocks();
  getDoctorById.mockResolvedValue({
    data: {
      id: 3,
      name: "นพ. ตัวอย่าง ใจดี",
      specialty: "จิตแพทย์",
      hospital: "MediCare Mind Clinic",
      rating: 4.5,
      experienceYears: 8,
      fee: 900,
      languages: ["ไทย", "English"],
      bio: "เชี่ยวชาญด้านอารมณ์และความเครียด",
      availableSlots: ["2025-08-30 09:30", "2025-08-31 10:00"],
      license: { issuer: "แพทยสภา", status: "ตรวจสอบได้", proofUrl: "https://example.com" },
      boardCertifications: ["Thai Board of Psychiatry"],
    },
  });
});

test("โหลดรายละเอียดหมอและกด slot แล้วนำทางไปจองพร้อม state", async () => {
  render(
    <MemoryRouter initialEntries={["/doctors/3"]}>
      <Routes>
        <Route path="/doctors/:id" element={<DoctorDetailPage />} />
      </Routes>
    </MemoryRouter>
  );

  await waitFor(() => expect(getDoctorById).toHaveBeenCalledWith("3"));

  // รอให้ spinner (progressbar) หาย ถ้ามี
  try {
    await waitForElementToBeRemoved(() => screen.getByRole("progressbar"), { timeout: 1500 });
  } catch (_) { /* ไม่มี spinner ก็ผ่าน */ }

  // มีหลาย element ชื่อเดียวกัน → ใช้ findAll แล้วเช็คตัวแรก
  const nameEls = await screen.findAllByRole("heading", { name: /นพ\. ตัวอย่าง ใจดี/ });
  expect(nameEls[0]).toBeInTheDocument();
  expect(await screen.findByText(/จิตแพทย์/)).toBeInTheDocument();

  // หา button ของ slot ที่มี "09:30" แบบยืดหยุ่น
  let slotBtn = screen.queryByRole("button", { name: /09:30/ });
  if (!slotBtn) {
    const allBtns = await screen.findAllByRole("button");
    slotBtn = allBtns.find((b) => b.textContent?.includes("09:30"));
  }
  expect(slotBtn).toBeTruthy();

  fireEvent.click(slotBtn);

  expect(mockNavigate).toHaveBeenCalledWith("/appointments", {
    state: { doctorId: 3, date: "2025-08-30", time: "09:30" },
  });
});
