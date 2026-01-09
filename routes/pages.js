const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');

router.get('/', pageController.home);
router.get('/constructor', pageController.constructor);
router.get('/order-success', pageController.orderSuccess);

module.exports = router;
