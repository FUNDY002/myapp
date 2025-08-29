import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { act } from "react";

jest.mock("../../services/api", () => ({
  searchDoctors: jest.fn(),
}));

import DoctorSearchPage from "../DoctorSearchPage";
import { searchDoctors } from "../../services/api";

const flush = async () => { await act(async () => { await Promise.resolve(); }); };

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  searchDoctors.mockResolvedValue({ data: [] });
});

afterEach(() => {
  jest.useRealTimers();
});

test("debounce: พิมพ์แล้วรอ 350ms จึงยิงค้นหา", async () => {
  render(
    <MemoryRouter>
      <DoctorSearchPage />
    </MemoryRouter>
  );
  await flush();

  await waitFor(() => expect(searchDoctors).toHaveBeenCalled());
  searchDoctors.mockClear();

  const input = screen.getByPlaceholderText(/ค้นหา/i);
  fireEvent.change(input, { target: { value: "กิตติ" } });

  await act(async () => { jest.advanceTimersByTime(200); });
  await flush();
  expect(searchDoctors).not.toHaveBeenCalled();

  await act(async () => { jest.advanceTimersByTime(200); });
  await flush();

  await waitFor(() => {
    expect(searchDoctors).toHaveBeenCalledWith("กิตติ", "");
  });
});

test("เปลี่ยนหมวดหมู่เป็น อายุรแพทย์ แล้วค้นด้วย keyword", async () => {
  render(
    <MemoryRouter>
      <DoctorSearchPage />
    </MemoryRouter>
  );
  await flush();

  await waitFor(() => expect(searchDoctors).toHaveBeenCalled());
  searchDoctors.mockClear();

  fireEvent.click(screen.getByRole("button", { name: "อายุรแพทย์" }));

  await act(async () => { jest.advanceTimersByTime(400); });
  await flush();

  await waitFor(() =>
    expect(searchDoctors).toHaveBeenCalledWith("", "internal")
  );

  const input = screen.getByPlaceholderText(/ค้นหา/i);
  fireEvent.change(input, { target: { value: "ศิรินภา" } });

  await act(async () => { jest.advanceTimersByTime(400); });
  await flush();

  await waitFor(() => {
    const last = searchDoctors.mock.calls.at(-1);
    expect(last[0]).toBe("ศิรินภา");
    expect(last[1]).toBe("internal");
  });
});
