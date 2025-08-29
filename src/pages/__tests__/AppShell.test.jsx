import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithRouterUI } from "../../test-utils";

import AppShell from "../../components/AppShell";

beforeEach(() => {
  localStorage.setItem("token", "abcd");
  localStorage.setItem("user", JSON.stringify({ id: 1, username: "test" }));
});

afterEach(() => {
  localStorage.clear();
});

test("กดปุ่มเมนูแล้ว Drawer เปิด", () => {
  renderWithRouterUI(<AppShell><div>content</div></AppShell>);
  const menuBtn = screen.getByRole("button", { name: /menu|เมนู|เปิดเมนู/i });
  fireEvent.click(menuBtn);

  // ตรวจว่ามีเมนูโผล่ (เช่น ลิงก์ Home / Doctors)
  expect(screen.getByText(/home/i)).toBeInTheDocument(); // ปรับเป็นข้อความจริงในเมนูคุณ
});

test("กด Logout ลบ token", () => {
  renderWithRouterUI(<AppShell><div>content</div></AppShell>);
  const logoutBtn = screen.getByRole("button", { name: /logout|ออกจากระบบ/i });
  fireEvent.click(logoutBtn);

  expect(localStorage.getItem("token")).toBeNull();
  expect(localStorage.getItem("user")).toBeNull();
});
