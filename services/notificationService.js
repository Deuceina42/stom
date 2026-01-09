const telegramService = require('./telegramService');

const notificationService = {
    async notifyAdminNewOrder(order) {
        if (!order) {
            return;
        }
        const lines = [
            'Новый заказ на песню',
            `Номер: ${order.order_number}`,
            `Получатель: ${order.recipient_name}`,
            `Событие: ${order.occasion}`,
            `Телефон: ${order.customer_phone || '-'}`,
            `Telegram: ${order.telegram_username || '-'}`
        ];
        await telegramService.notifyAdmin(lines.join('\n'));
    },
    async notifyUserOrderReady(order) {
        if (!order) {
            return;
        }
        const audioLink = order.audio_path ? `${process.env.APP_URL || ''}${order.audio_path}` : null;
        const message = [
            `Ваша песня готова! Заказ ${order.order_number}.`,
            audioLink ? `Ссылка для прослушивания: ${audioLink}` : 'Ссылка будет доступна в личном кабинете.'
        ].join('\n');

        await telegramService.notifyUser(order.telegram_chat_id, message);
    }
};

module.exports = notificationService;
