# ギニアビサウ旅日記 — Guinea-Bissau Visual Novel Presentation (Host + Mobile Controller)

สไลด์นำเสนอสไตล์ **เกม Visual Novel (VN) ญี่ปุ่น** ลายเส้น **2.5D Semi-Realistic Anime BJD / Doll-like Aesthetic** ผสมภาพถ่ายจริงของประเทศกินี-บิสเซา เล่าเรื่องเบาๆ สนุกๆ ตั้งแต่ลงสนามบินจนไปถามชาวบ้านตามจุดต่างๆ

## โครงสร้างระบบ (Host + Controller)
- `index.html` — หน้า Launcher เลือกเปิดโหมด Host หรือ Controller
- `host.html` — หน้าจอนำเสนอ (PC / โปรเจกเตอร์) แสดงภาพจริง 16:9 + ตัวละครสไปรท์ BJD 2.5D โปร่งใส + กล่องบทสนทนา VN + QR Code สำหรับเชื่อมต่อมือถือ
- `control.html` — รีโมทบนมือถือ:
  - **🔍 ค้นหาโฮสที่เปิดอยู่ (Active Hosts Discovery):** ค้นหาทั้งในวง Wi-Fi เดียวกัน (ผ่าน `server.py`), ผ่าน Cloud Lobby WebSocket (กรณีอยู่คนละเน็ต/โฮสต์ออนไลน์) และแท็บเบราว์เซอร์เดียวกัน
  - **📜 สคริปต์บทพูดหน้านี้:** แสดงบทพูดภาษาญี่ปุ่นเต็ม + คำแปลไทย + พรีวิวฉากถัดไป
  - **🎮 ปุ่มควบคุม:** เดินบทต่อ (`Next`), ย้อนกลับ (`Back`), ข้ามไปฉาก `1–7`, แสดงข้อความทันที, สลับคำแปลไทยบนจอ Host, ซ่อน/แสดง QR, เต็มจอ และปุ่มยิงรีแอคชั่น (`ว้าว!`, `อ๋อ!`, `น่ากิน!`, `ปรบมือ`)

## วิธีใช้งาน
### แบบที่ 1: รันบนคอมพิวเตอร์ + คุมจากมือถือใน Wi-Fi เดียวกัน (แนะนำ)
```bash
python server.py
```
1. เปิด `http://localhost:8123/host.html` บนคอมพิวเตอร์/โปรเจกเตอร์
2. ใช้มือถือ (ต่อ Wi-Fi เดียวกัน) สแกน QR Code บนจอ Host หรือเข้า `http://<IP-เครื่องคอม>:8123/control.html` แล้วกด **"สแกนใหม่"** เพื่อเชื่อมต่อกับ Host ที่เปิดอยู่

### แบบที่ 2: โฮสต์ออนไลน์ฟรี (เปิดจากทุกเครื่อง / คนละเน็ตได้)
อัปโหลดโฟลเดอร์ `guinea-bissau-presentation` ทั้งโฟลเดอร์ขึ้น:
- **Netlify Drop:** https://app.netlify.com/drop (ลากโฟลเดอร์วางได้เลย)
- **Cloudflare Pages:** Workers & Pages → Create → Pages → Direct Upload
- **GitHub Pages:** อัปโหลดขึ้น Repo แล้วเปิด Pages

เมื่อเปิดจากโฮสต์ออนไลน์ `sync.js` จะเชื่อมต่อผ่าน Cloud Lobby (MQTT over WSS) ให้ `control.html` ค้นหา Host ที่เปิด `host.html` อยู่และควบคุมข้ามเครื่องได้ทันที
