import "@testing-library/jest-dom";

// mock axios กัน Jest ไป parse axios (ESM) ตอนเทสต์
jest.mock("axios", () => {
  const m = {
    get: jest.fn(),
    post: jest.fn(),
    create: jest.fn(() => ({ get: jest.fn(), post: jest.fn() })),
  };
  return { __esModule: true, default: m };
});

// mock window.alert ทั้งโปรเจ็กต์ (กัน jsdom โวย)
beforeAll(() => {
  Object.defineProperty(window, "alert", {
    writable: true,
    value: jest.fn(),
  });
});

// 🔇 กรอง React Router future flag warnings ออกจาก console.warn
const realWarn = console.warn;
beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation((...args) => {
    const msg = String(args[0] ?? "");
    if (msg.includes("React Router Future Flag Warning")) return;
    if (msg.includes("Relative route resolution within Splat routes")) return;
    realWarn(...args);
  });
});
