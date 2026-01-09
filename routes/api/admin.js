const express = require('express');
const router = express.Router();
const adminController = require('../../controllers/adminController');
const { requireAdmin } = require('../../middlewares/auth');

router.get('/orders', requireAdmin, adminController.listOrdersJson);

module.exports = router;
