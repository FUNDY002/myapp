// src/App.test.js
import { render } from "@testing-library/react";
import App from "./App";

test("App renders without crash (smoke)", () => {
  render(<App />); // ไม่ต้องห่อ Router เพราะ App มี BrowserRouter อยู่แล้ว
  expect(document.body).toBeTruthy();
});
