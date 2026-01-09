const axios = require('axios');
const telegramConfig = require('../config/telegram');

const sendMessage = async (token, chatId, text) => {
    if (!token || !chatId || !text) {
        return;
    }
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    try {
        await axios.post(url, {
            chat_id: chatId,
            text
        });
    } catch (err) {
        console.error('Telegram send failed:', err.message);
    }
};

const notifyAdmin = async (text) => {
    if (!telegramConfig.adminChatId) {
        return;
    }
    return sendMessage(telegramConfig.adminToken, telegramConfig.adminChatId, text);
};

const notifyUser = async (chatId, text) => {
    if (!chatId) {
        return;
    }
    return sendMessage(telegramConfig.userToken, chatId, text);
};

const parseWebhookUpdate = (update) => {
    if (!update || !update.message) {
        return null;
    }

    const { message } = update;
    if (!message.text) {
        return null;
    }

    const text = message.text.trim();
    const match = text.match(/\/start(?:@\w+)?\s+([A-Za-z0-9_-]+)/);
    if (!match) {
        return null;
    }

    return {
        orderNumber: match[1],
        chatId: String(message.chat.id),
        username: message.from ? message.from.username : null
    };
};

module.exports = {
    notifyAdmin,
    notifyUser,
    parseWebhookUpdate
};
