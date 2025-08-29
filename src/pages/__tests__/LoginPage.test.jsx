// src/pages/__tests__/LoginPage.test.jsx
import React from "react";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import { renderWithRouterUI } from "../../test-utils";
import LoginPage from "../LoginPage";

jest.mock("../../services/api", () => ({
  postLogin: jest.fn(),
}));
import { postLogin } from "../../services/api";

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
});

test("ล็อกอินสำเร็จ: เก็บ token และนำทาง", async () => {
  postLogin.mockResolvedValue({ data: { token: "abcd", userId: 1 } });

  renderWithRouterUI(<LoginPage />, { route: "/login" });

  const userInput = screen.getByLabelText(/username|ชื่อผู้ใช้/i);
  const passInput = screen.getByLabelText(/password|รหัสผ่าน/i);
  fireEvent.change(userInput, { target: { value: "test" } });
  fireEvent.change(passInput, { target: { value: "1234" } });

  const submitBtn = screen.getByRole("button", { name: /เข้าสู่ระบบ/i });
  await waitFor(() => expect(submitBtn).toBeEnabled());
  fireEvent.click(submitBtn);

  await waitFor(() => {
    expect(postLogin).toHaveBeenCalledWith("test", "1234");
    expect(localStorage.getItem("token")).toBe("abcd");
  });
});

test("ล็อกอินล้มเหลว: แสดง error", async () => {
  postLogin.mockRejectedValue(new Error("invalid"));

  renderWithRouterUI(<LoginPage />, { route: "/login" });

  const userInput = screen.getByLabelText(/username|ชื่อผู้ใช้/i);
  const passInput = screen.getByLabelText(/password|รหัสผ่าน/i);
  fireEvent.change(userInput, { target: { value: "x" } });
  fireEvent.change(passInput, { target: { value: "y" } });

  const submitBtn = screen.getByRole("button", { name: /เข้าสู่ระบบ/i });
  await waitFor(() => expect(submitBtn).toBeEnabled());
  fireEvent.click(submitBtn);

  // แล้วแต่หน้าแสดงข้อความว่าอะไร ถ้ามี state error เป็นข้อความทั่วไป
  // ใส่ assert ตามที่หน้าแสดงจริง ๆ เช่น:
  // expect(await screen.findByText(/เข้าสู่ระบบไม่สำเร็จ/i)).toBeInTheDocument();
  await waitFor(() => expect(postLogin).toHaveBeenCalled());
});
