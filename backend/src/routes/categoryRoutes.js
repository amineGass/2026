const express = require('express');
const {
  getAllCategories,
  getCategory,
  create,
  update,
  remove
} = require('../controllers/categoryController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', getAllCategories);
router.get('/:id', getCategory);
router.post('/', authMiddleware, roleMiddleware(['administrator']), create);
router.put('/:id', authMiddleware, roleMiddleware(['administrator']), update);
router.delete('/:id', authMiddleware, roleMiddleware(['administrator']), remove);

module.exports = router;
