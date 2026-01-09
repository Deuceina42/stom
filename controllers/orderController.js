const orderService = require('../services/orderService');
const notificationService = require('../services/notificationService');
const { normalizePhone, normalizeTelegram } = require('../utils/validators');

const orderController = {
    async startOrder(req, res, next) {
        try {
            const ageValue = req.body.recipient_age ? Number(req.body.recipient_age) : null;
            const payload = {
                recipient_name: (req.body.recipient_name || '').trim(),
                recipient_gender: req.body.recipient_gender,
                recipient_age: Number.isNaN(ageValue) ? null : ageValue,
                occasion: (req.body.occasion || '').trim(),
                song_style: (req.body.song_style || '').trim(),
                song_mood: (req.body.song_mood || '').trim(),
                additional_details: (req.body.additional_details || '').trim(),
                telegram_username: normalizeTelegram(req.body.telegram_username || '')
            };

            const order = await orderService.startOrder(payload);
            res.json({
                success: true,
                data: {
                    orderNumber: order.order_number
                }
            });
        } catch (err) {
            next(err);
        }
    },
    async confirmPhone(req, res, next) {
        try {
            const orderNumber = (req.body.order_number || '').trim();
            const phone = normalizePhone(req.body.customer_phone || '');

            const order = await orderService.confirmPhone(orderNumber, phone);
            await notificationService.notifyAdminNewOrder(order);

            res.json({
                success: true,
                data: {
                    orderNumber: order.order_number
                }
            });
        } catch (err) {
            next(err);
        }
    },
    async getByNumber(req, res, next) {
        try {
            const orderNumber = req.params.orderNumber;
            const order = await orderService.getByNumber(orderNumber);
            if (!order) {
                return res.status(404).json({ success: false, message: 'Order not found' });
            }
            res.json({ success: true, data: order });
        } catch (err) {
            next(err);
        }
    }
};

module.exports = orderController;
