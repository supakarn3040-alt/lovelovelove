// Vercel serverless function: sends the selected answer to a Telegram chat.
// Configure TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel Project Settings > Environment Variables.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { choice } = req.body || {};
  if (!["กลับมาดีกานนนน", "พอแค่ตรงนี้"].includes(choice)) {
    return res.status(400).json({ error: "Invalid choice" });
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(503).json({ error: "Notification is not configured" });
  try {
    const telegram = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: `มีคนตอบหน้าเว็บแล้ว 💌\\nคำตอบ: ${choice}` })
    });
    if (!telegram.ok) return res.status(502).json({ error: "Telegram send failed" });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "Notification failed" });
  }
}
