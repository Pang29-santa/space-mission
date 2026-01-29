# 🌌 Space Mission Control (ศูนย์บัญชาการภารกิจอวกาศ)

เว็บไซต์เพื่อการเรียนรู้ระบบสุริยะจักรวาลแบบโต้ตอบ (Interactive Education Hub) ที่มาพร้อมกับความสวยงามตระการตาและเทคโนโลยี AI สุดล้ำ

## ✨ ฟีเจอร์หลัก (Key Features)

### 1. 🪐 ระบบสุริยะ 3 มิติ (3D Solar System Simulation)
- จำลองระบบสุริยะด้วย **Three.js** ที่สวยงามและสมจริง
- ดาวเคราะห์ทุกดวงหมุนรอบดวงอาทิตย์ด้วยความเร็วสัมพัทธ์ที่ถูกต้อง
- รองรับการ Zoom เข้า/ออก และหมุนดูได้รอบทิศทาง 360 องศา
- กราฟิกคุณภาพสูง แต่ปรับจูนให้ **กินทรัพยากรเครื่องน้อยที่สุด** (Low Resource Usage)

### 2. 👩‍🚀 AI ผู้ช่วยอัจฉริยะ "อารียา" (Areeya AI Assistant)
- แชทบอทอัจฉริยะที่พร้อมตอบทุกคำถามดาราศาสตร์
- ขับเคลื่อนด้วย **Groq API (Llama 3)** ที่ประมวลผลไวมาก
- **พูดโต้ตอบได้! (Text-to-Speech)**: อารียาจะอ่านคำตอบให้ฟังด้วยเสียงภาษาไทย
- ทำงานบนฝั่ง **Client-side 100%** ไม่ต้องมี Server Backend ให้ยุ่งยาก

### 3. 🛸 แดชบอร์ดข้อมูล (Mission Dashboard)
- แสดงข้อมูลเชิงลึกของดาวแต่ละดวง (อุณหภูมิ, ขนาด, ระยะห่าง)
- ดีไซน์แบบ **Glassmorphism** ล้ำยุค (Sci-fi UI)
- เกร็ดความรู้แบบสุ่มที่น่าสนใจ (Fun Facts)

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **Frontend Framework**: Angular 19 (Standalone Components & Signals)
- **3D Graphics**: Three.js
- **Artificial Intelligence**: Groq API (Llama-3-70b)
- **Voice Synthesis**: Web Speech API (Browser Native)
- **Styling**: SCSS / CSS3 (Neon Glow & Futuristic Design)

## 📦 การติดตั้งและใช้งาน (Installation)

1. **Clone โปรเจกต์**
   ```bash
   git clone https://github.com/Pang29-santa/space-mission.git
   cd space-mission
   ```

2. **ติดตั้ง Dependencies**
   ```bash
   npm install
   ```

3. **ตั้งค่า API Key** (ถ้าต้องการแก้ key ใหม่)
   - ไปที่ `src/environments/environment.ts`
   - ใส่ Key ของคุณที่ `groqApiKey`

4. **รันโปรเจกต์**
   ```bash
   npm start
   ```
   และเปิด Browser ไปที่ `http://localhost:4200`

## 🚀 การปรับแต่งประสิทธิภาพ (Performance Tuning)
โปรเจกต์นี้ถูกจูนมาเพื่อให้ทำงานได้ลื่นไหลแม้บนเครื่องสเปคไม่สูง:
- จำกัดเฟรมเรต 3D ไว้ที่ **30 FPS** เพื่อลดความร้อน GPU
- ลดความละเอียด Polygon ของโมเดลดาวเคราะห์ลง
- ใช้การเรนเดอร์แบบ 1:1 Pixel Ratio

---
*Developed with ❤️ for space lovers.*
