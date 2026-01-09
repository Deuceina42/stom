const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { requireAdmin } = require('../middlewares/auth');
const { audioUpload } = require('../services/fileStorageService');

router.get('/', requireAdmin, adminController.listOrders);
router.get('/orders/:id', requireAdmin, adminController.viewOrder);
router.post('/orders/:id/audio', requireAdmin, audioUpload.single('audio'), adminController.uploadAudio);

module.exports = router;
