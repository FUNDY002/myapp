// src/pages/__tests__/MyAppointmentsPage.test.jsx
import React from "react";
import { renderWithRouterUI } from "../../test-utils";
import { screen, waitFor } from "@testing-library/react";
import MyAppointmentsPage from "../MyAppointmentsPage";
import { getMyAppointments } from "../../services/api";

jest.mock("../../services/api", () => ({
  getMyAppointments: jest.fn(),
  deleteAppointment: jest.fn(),
}));

beforeEach(() => {
  localStorage.setItem("userId", "1");
  getMyAppointments.mockResolvedValue({
    data: [
      { id: 1, doctorId: 3, doctorName: "นพ. ใจดี", date: "2025-09-01", time: "10:00" },
      { id: 2, doctorId: 2, doctorName: "พญ. ศิรินภา", date: "2025-09-02", time: "14:00" },
    ],
  });
});

afterEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});

test("แสดงรายการนัด", async () => {
  renderWithRouterUI(<MyAppointmentsPage />);

  await waitFor(() => expect(getMyAppointments).toHaveBeenCalledWith(1));

  const match1 = (_, node) => node?.textContent?.includes("นพ. ใจดี");
  const match2 = (_, node) => node?.textContent?.includes("พญ. ศิรินภา");

  const [item1] = await screen.findAllByText(match1);
  const [item2] = await screen.findAllByText(match2);

  expect(item1).toBeInTheDocument();
  expect(item2).toBeInTheDocument();
});
