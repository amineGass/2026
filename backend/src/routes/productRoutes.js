const express = require('express');
const { getAllProducts, getProduct, create, update, remove } = require('../controllers/productController');
const { getProductFromQr } = require('../controllers/qrController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', getAllProducts);
router.get('/qr/:productId', getProductFromQr);
router.get('/:id', getProduct);
router.post('/', authMiddleware, roleMiddleware(['administrator']), create);
router.put('/:id', authMiddleware, roleMiddleware(['administrator']), update);
router.delete('/:id', authMiddleware, roleMiddleware(['administrator']), remove);

module.exports = router;
