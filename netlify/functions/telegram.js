// Telefon numarasını Telegram'a iletir. Token ve chat id Netlify ortam değişkenlerinden okunur.
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "" };
  let telefon = "";
  try { telefon = String(JSON.parse(event.body || "{}").telefon || ""); } catch (e) {}
  telefon = telefon.replace(/[^0-9+ ]/g, "").slice(0, 20);
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat || telefon.length < 10) return { statusCode: 400, body: "" };
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text: `📞 Yeni talep (Germiyan Villa)\n${telefon}` })
  });
  return { statusCode: r.ok ? 200 : 502, body: "" };
};
