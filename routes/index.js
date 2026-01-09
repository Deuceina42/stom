const express = require('express');
const router = express.Router();

const pagesRouter = require('./pages');
const apiOrdersRouter = require('./api/orders');
const adminRouter = require('./admin');
const apiAdminRouter = require('./api/admin');
const telegramWebhookRouter = require('./api/telegram-webhook');

router.use('/', pagesRouter);
router.use('/api/orders', apiOrdersRouter);
router.use('/api/telegram-webhook', telegramWebhookRouter);
router.use('/admin', adminRouter);
router.use('/api/admin', apiAdminRouter);

module.exports = router;
