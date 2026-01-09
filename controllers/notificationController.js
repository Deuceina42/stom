const orderService = require('../services/orderService');
const telegramService = require('../services/telegramService');

const notificationController = {
    async telegramWebhook(req, res, next) {
        try {
            const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
            if (secret && req.headers['x-telegram-bot-api-secret-token'] !== secret) {
                return res.status(401).send('Unauthorized');
            }

            const payload = telegramService.parseWebhookUpdate(req.body);
            if (payload && payload.orderNumber && payload.chatId) {
                await orderService.attachTelegramChat(payload.orderNumber, payload.chatId, payload.username);
            }

            res.sendStatus(200);
        } catch (err) {
            next(err);
        }
    }
};

module.exports = notificationController;
