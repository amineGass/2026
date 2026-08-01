const mongoose = require('mongoose');
const { getActiveProductById } = require('../services/productService');
const { approveQrScan } = require('../services/qrService');

async function getProductFromQr(req, res) {
  try {
    const { productId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ success: false, message: 'Invalid product id' });
    }

    const product = await getActiveProductById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Failed to fetch product from QR code' });
  }
}

async function approveQrScanController(req, res) {
  try {
    const { scannedData } = req.body || {};

    if (typeof scannedData !== 'string' || !scannedData.trim()) {
      return res.status(400).json({ success: false, message: 'A scanned QR value is required' });
    }

    const result = await approveQrScan(scannedData);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'QR approval failed' });
  }
}

module.exports = { getProductFromQr, approveQrScanController };
