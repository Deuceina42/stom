const crypto = require('crypto');
const Order = require('../models/Order');
const { validateStartOrder, validatePhone } = require('../utils/validators');

const generateOrderNumber = async () => {
    const prefix = process.env.ORDER_PREFIX || 'SG';
    const length = Number(process.env.ORDER_NUMBER_LENGTH) || 8;

    for (let i = 0; i < 5; i += 1) {
        const randomPart = crypto.randomBytes(6).toString('hex').slice(0, length).toUpperCase();
        const orderNumber = `${prefix}${randomPart}`;
        const existing = await Order.findByNumber(orderNumber);
        if (!existing) {
            return orderNumber;
        }
    }

    return `${prefix}${Date.now()}`;
};

const orderService = {
    async startOrder(data) {
        validateStartOrder(data);
        const orderNumber = await generateOrderNumber();
        await Order.createDraft({
            ...data,
            order_number: orderNumber
        });

        return Order.findByNumber(orderNumber);
    },
    async confirmPhone(orderNumber, phone) {
        validatePhone(orderNumber, phone);
        const updated = await Order.confirmPhone(orderNumber, phone);
        if (!updated) {
            throw new Error('Order not found');
        }
        return Order.findByNumber(orderNumber);
    },
    async getByNumber(orderNumber) {
        return Order.findByNumber(orderNumber);
    },
    async attachTelegramChat(orderNumber, chatId, username) {
        await Order.attachTelegramChat(orderNumber, chatId, username);
        return Order.findByNumber(orderNumber);
    }
};

module.exports = orderService;
