export default async function handler(req, res) {
  const text = (req.body && req.body.text) || req.query.text;
  if (!text) {
    return res.status(400).json({ error: "Нет текста сообщения" });
  }

  const token = (process.env.BOT_TOKEN || "").trim();
  const chatId = (process.env.CHAT_ID || "").trim();

  if (!token || !chatId) {
    return res.status(500).json({ error: "В Vercel не найдены BOT_TOKEN или CHAT_ID" });
  }

  const tgRes = await fetch(https://telegram.org{token}/sendMessage, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: 💌 Новое анонимное сообщение:\n\n${text}
    })
  });

  const data = await tgRes.json();
  if (!tgRes.ok) {
    return res.status(500).json({ error: data.description });
  }

  return res.status(200).json({ ok: true });
}
