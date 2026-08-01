const Category = require('../models/categoryModel');

async function listCategories() {
  return Category.find({ isActive: true }).sort({ createdAt: -1 });
}

async function getCategoryById(id) {
  return Category.findById(id);
}

async function createCategory(payload) {
  const existingCategory = await Category.findOne({ $or: [{ name: payload.name }, { slug: payload.slug }] });
  if (existingCategory) {
    const error = new Error('Category already exists');
    error.statusCode = 409;
    throw error;
  }

  return Category.create(payload);
}

async function updateCategory(id, payload) {
  const category = await Category.findById(id);
  if (!category) {
    const error = new Error('Category not found');
    error.statusCode = 404;
    throw error;
  }

  Object.assign(category, payload);
  return category.save();
}

async function deleteCategory(id) {
  const category = await Category.findById(id);
  if (!category) {
    const error = new Error('Category not found');
    error.statusCode = 404;
    throw error;
  }

  category.isActive = false;
  return category.save();
}

module.exports = { listCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
