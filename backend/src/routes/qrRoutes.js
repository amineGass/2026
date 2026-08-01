const express = require('express');
const { approveQrScanController } = require('../controllers/qrController');

const router = express.Router();

router.post('/approve', approveQrScanController);

module.exports = router;
