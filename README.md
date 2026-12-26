# กลับมาดีกันนะ ♡

เว็บจดหมาย 3 ส่วน: หน้าให้เลือกคำตอบ, หน้าข้อความเมื่อเลือกกลับมาดีกัน (แบ่งเป็น 2 หน้า), และหน้าข้อความอวยพรเมื่อเลือกพอแค่ตรงนี้

## เปิดเว็บในเครื่อง
1. แตก ZIP
2. เปิดโฟลเดอร์ `come-back-love-site` ใน VS Code (ต้องเป็นโฟลเดอร์ที่มี `package.json`)
3. เปิด Terminal แล้วรัน `npm install`
4. รัน `npm run dev` แล้วเปิด URL ที่แสดง

## Login
- Username: `Supakarn`
- Password: `200869`

## เพลง
ใช้ไฟล์ `assets/our-song.mp3` ซึ่งเป็นเพลงที่แนบมา เพลงเริ่มเล่นหลัง Login สำเร็จ มีปุ่มหยุดเพลงเพียงปุ่มเดียว
หมายเหตุ: เบราว์เซอร์อาจบล็อก autoplay ได้ในบางกรณี แต่การกด Login เป็นการแตะจากผู้ใช้แล้วจึงควรเริ่มเล่นได้

## แจ้งเตือนเมื่อมีคนเลือกคำตอบ (Telegram + Vercel)
เว็บส่งคำตอบไปยัง Telegram ได้เมื่อ deploy บน Vercel และตั้งค่า:
1. สร้าง Telegram bot ด้วย `@BotFather` แล้วคัดลอก Bot Token
2. ส่งข้อความหา bot หนึ่งครั้ง แล้วเปิด `https://api.telegram.org/botใส่_TOKEN_ตรงนี้/getUpdates` เพื่อดู `chat.id`
3. ใน Vercel > Project > Settings > Environment Variables เพิ่ม `TELEGRAM_BOT_TOKEN` และ `TELEGRAM_CHAT_ID`
4. Redeploy โปรเจกต์

ไฟล์ `api/notify.js` เป็นฟังก์ชันฝั่งเซิร์ฟเวอร์ เก็บ Token ไว้ใน Vercel เท่านั้น อย่าใส่ Token ลงใน `script.js` หรือไฟล์หน้าเว็บ
ถ้ายังไม่ตั้งค่า Telegram เว็บไซต์ยังใช้งานและอ่านข้อความได้ แต่จะไม่สามารถส่งแจ้งเตือนได้

## Deploy
อัปโหลดโฟลเดอร์นี้ขึ้น GitHub แล้ว Import Repository ใน Vercel โดยตั้ง Root Directory เป็น `./` (หรือโฟลเดอร์โปรเจกต์นี้หาก repo มีหลายโฟลเดอร์) และ Build Command `npm run build` / Output Directory `dist`.
