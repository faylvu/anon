export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { text } = req.body || {};
  if (!text  typeof text !== "string"  !text.trim()) {
    return res.status(400).json({ error: "Empty message" });
  }

  const token = (process.env.BOT_TOKEN || "").trim();
  const chatId = (process.env.CHAT_ID || "").trim();

  if (!token || !chatId) {
    return res.status(500).json({ error: "Не найдены BOT_TOKEN или CHAT_ID в Vercel" });
  }

  const message = 💌 Новое анонимное сообщение:\n\n${text.trim()};

  try {
    const tgRes = await fetch(https://telegram.org{token}/sendMessage, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message
      })
    });

    const data = await tgRes.json();

    if (!tgRes.ok) {
      return res.status(500).json({ error: Ошибка Telegram: ${data.description} });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: Сбой сети: ${err.message} });
  }
}
