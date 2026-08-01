const {
  listCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../services/categoryService');
const { validateCategoryInput } = require('../validators/categoryValidator');
const mongoose = require('mongoose');

async function getAllCategories(req, res) {
  try {
    const categories = await listCategories();
    return res.status(200).json({ success: true, data: categories });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Failed to fetch categories' });
  }
}

async function getCategory(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid category id' });
    }

    const category = await getCategoryById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    return res.status(200).json({ success: true, data: category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Failed to fetch category' });
  }
}

async function create(req, res) {
  try {
    const validation = validateCategoryInput(req.body);
    if (validation.errors.length) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const category = await createCategory(validation.normalized);
    return res.status(201).json({ success: true, data: category });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || 'Failed to create category' });
  }
}

async function update(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid category id' });
    }

    const validation = validateCategoryInput(req.body);
    if (validation.errors.length) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const category = await updateCategory(req.params.id, validation.normalized);
    return res.status(200).json({ success: true, data: category });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || 'Failed to update category' });
  }
}

async function remove(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid category id' });
    }

    const category = await deleteCategory(req.params.id);
    return res.status(200).json({ success: true, data: category });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || 'Failed to delete category' });
  }
}

module.exports = { getAllCategories, getCategory, create, update, remove };
