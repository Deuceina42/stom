const Order = require('../models/Order');
const notificationService = require('../services/notificationService');

const adminController = {
    async listOrders(req, res, next) {
        try {
            const orders = await Order.getAll();
            res.render('orders', {
                pageTitle: 'Заказы',
                pageClass: 'page-admin',
                orders
            });
        } catch (err) {
            next(err);
        }
    },
    async listOrdersJson(req, res, next) {
        try {
            const orders = await Order.getAll();
            res.json({ success: true, data: orders });
        } catch (err) {
            next(err);
        }
    },
    async viewOrder(req, res, next) {
        try {
            const order = await Order.findById(req.params.id);
            if (!order) {
                return res.status(404).render('404');
            }
            res.render('order-detail', {
                pageTitle: `Заказ ${order.order_number}`,
                pageClass: 'page-admin',
                order
            });
        } catch (err) {
            next(err);
        }
    },
    async uploadAudio(req, res, next) {
        try {
            const orderId = Number(req.params.id);
            const order = await Order.findById(orderId);
            if (!order) {
                return res.status(404).render('404');
            }
            if (!req.file) {
                return res.status(400).send('Audio file is required');
            }

            const audioPath = `/audio/${req.file.filename}`;
            await Order.updateAudio(orderId, audioPath);

            const updatedOrder = await Order.findById(orderId);
            await notificationService.notifyUserOrderReady(updatedOrder);

            res.redirect('/admin');
        } catch (err) {
            next(err);
        }
    }
};

module.exports = adminController;
