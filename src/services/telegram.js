const axios = require("axios");

async function sendTelegramMessage(chatId, text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.warn("[telegram] TELEGRAM_BOT_TOKEN not set — reply would have been:\n", text);
    return;
  }

  const host = "api.telegram.org";
  const endpoint = "https://" + host + "/bot" + token + "/sendMessage";

  try {
    await axios.post(endpoint, {
      chat_id: chatId,
      text: typeof text === "string" ? text : String(text)
    });
  } catch (err) {
    console.error("[telegram] Failed to send message:", err.response?.data || err.message);
  }
}

module.exports = { sendTelegramMessage };
