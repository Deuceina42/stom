module.exports = {
    adminToken: process.env.TELEGRAM_BOT_TOKEN,
    adminChatId: process.env.TELEGRAM_CHAT_ID,
    userToken: process.env.TELEGRAM_USER_NOTIFY_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN,
    botUsername: process.env.TELEGRAM_BOT_USERNAME
};
