# MediCare (React + MUI + React Router)

แอปเดโม่สำหรับค้นหาแพทย์ ดูรายละเอียด จองนัด และดู “นัดของฉัน”  
เทคโนโลยีหลัก: **React 19**, **React Router v6**, **Material UI v7**, **Jest/RTL**, **json-server**

---

## สเปกที่แนะนำ

- Node.js ≥ 18 (LTS แนะนำ 18/20)
- npm ≥ 9
- ระบบทดสอบ: Jest + React Testing Library
- Mock API: json-server (ผ่าน `server.js` และ `db.json`)

---

## โครงสร้างเส้นทาง (Routes)

- `/login` — หน้าล็อกอิน (เดโม่ผู้ใช้: **test** / **1234**)
- `/` — หน้า Home (**ต้องล็อกอิน**)
- `/doctors` — ค้นหาแพทย์ (พิมพ์ keyword / เลือก category)
- `/doctors/:id` — รายละเอียดแพทย์ + เลือก slot เพื่อนำไปจอง
- `/appointments` — จองนัด (ถ้ามาจากหน้าแพทย์ จะเติม `doctorId/doctorName` ให้อัตโนมัติ)
- `/my-appointments` — รายการนัดของฉัน (**ดูอย่างเดียว** ไม่มีปุ่มจอง)

> เส้นทางทั้งหมด (ยกเว้น `/login`) อยู่ใต้ `<ProtectedRoute>` ต้องมี `token` ใน `localStorage` จึงเข้าถึงได้

---

## ติดตั้ง & รันในโหมดพัฒนา (Development)

```bash
# 1) ติดตั้งแพ็กเกจ
npm install

# 2) เปิด Mock API (หน้าต่าง/แท็บเทอร์มินัลที่ 1)
npm run mock
# API จะอยู่ที่ http://localhost:3001

# 3) เปิดเว็บ (หน้าต่าง/แท็บเทอร์มินัลที่ 2)
npm start
# UI จะอยู่ที่ http://localhost:3000


REACT_APP_API_BASE=http://localhost:3001


# รัน dev UI
npm start

# รัน mock API (json-server ผ่าน server.js)
npm run mock

# รันทดสอบแบบโต้ตอบ (watch)
npm test

# รันทดสอบ + สรุป coverage (ไม่ watch)
npm test -- --coverage --watchAll=false

# ล้างแคชของ jest
npm test -- --clearCache

# สร้าง production build
npm run build

# เสิร์ฟ production build แบบโลคัลพอร์ต 3000
npx serve -s build -l 3000



src/
  App.js                      # กำหนด Router (Public/Protected)
  index.js                    # จุดเริ่ม React
  theme.js                    # (ถ้ามี) ธีม MUI
  setupTests.js               # ตั้งค่า Jest/RTL (stub alert ฯลฯ)
  components/
    AppShell.jsx              # Layout + Navbar + Drawer + <Outlet />
    ProtectedRoute.jsx        # เช็ค token ใน localStorage
  pages/
    HomePage.jsx
    DoctorSearchPage.jsx
    DoctorDetailPage.jsx
    AppointmentPage.jsx       # จองนัด + แสดงนัดของผู้ใช้
    MyAppointmentsPage.jsx    # แสดงนัดอย่างเดียว (ไม่มีปุ่มจอง)
    LoginPage.jsx
  services/
    api.js                    # ฟังก์ชันเรียก Mock API
server.js                     # json-server config (+ endpoint /login)
db.json                       # ข้อมูลจำลอง





