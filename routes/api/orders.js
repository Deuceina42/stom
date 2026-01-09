const express = require('express');
const router = express.Router();
const orderController = require('../../controllers/orderController');

router.post('/start', orderController.startOrder);
router.post('/confirm-phone', orderController.confirmPhone);
router.get('/:orderNumber', orderController.getByNumber);

module.exports = router;
