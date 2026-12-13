const axios = require("axios");

async function sendTelegramMessage(chatId, text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.warn("[telegram] TELEGRAM_BOT_TOKEN not set — reply would have been:\n", text);
    return;
  }

  const url = `https://telegram.org{token}/sendMessage`;

  try {
    await axios.post(url, {
      chat_id: chatId,
      text
    });
  } catch (err) {
    console.error("[telegram] Failed to send message:", err.response?.data || err.message);
  }
}

module.exports = { sendTelegramMessage };
