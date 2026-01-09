const express = require('express');
const router = express.Router();
const notificationController = require('../../controllers/notificationController');

router.post('/', notificationController.telegramWebhook);

module.exports = router;
