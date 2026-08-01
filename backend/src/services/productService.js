const mongoose = require('mongoose');
const Product = require('../models/productModel');
const Category = require('../models/categoryModel');

async function resolveCategoryIds(categoryFilter) {
  if (!categoryFilter) {
    return [];
  }

  if (mongoose.Types.ObjectId.isValid(categoryFilter)) {
    return [categoryFilter];
  }

  const categories = await Category.find({
    $or: [
      { name: new RegExp(categoryFilter, 'i') },
      { slug: new RegExp(categoryFilter, 'i') }
    ]
  }).select('_id');

  return categories.map((category) => category._id.toString());
}

async function listProducts(filters = {}) {
  const query = { isActive: true };
  const limit = Math.min(Math.max(Number(filters.limit) || 8, 1), 50);
  const skip = Math.max(Number(filters.skip) || 0, 0);

  if (filters.search) {
    const regex = new RegExp(filters.search, 'i');
    query.$or = [{ name: regex }, { description: regex }, { slug: regex }];
  }

  if (filters.category) {
    const categoryIds = await resolveCategoryIds(filters.category);
    if (!categoryIds.length) {
      return { products: [], total: 0, limit, skip, hasMore: false };
    }

    query.category = { $in: categoryIds };
  }

  if (filters.minPrice !== undefined) {
    query.price = { ...query.price, $gte: Number(filters.minPrice) };
  }

  if (filters.maxPrice !== undefined) {
    query.price = { ...query.price, $lte: Number(filters.maxPrice) };
  }

  if (filters.inStock === 'true') {
    query.stock = { $gt: 0 };
  }

  const [products, total] = await Promise.all([
    Product.find(query).populate('category').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Product.countDocuments(query)
  ]);

  return { products, total, limit, skip, hasMore: skip + products.length < total };
}

async function getProductById(id) {
  return Product.findById(id).populate('category');
}

async function getActiveProductById(id) {
  return Product.findOne({ _id: id, isActive: true }).populate('category');
}

async function createProduct(payload) {
  const categoryExists = await Category.findById(payload.category);
  if (!categoryExists) {
    const error = new Error('Category not found');
    error.statusCode = 404;
    throw error;
  }

  const existingProduct = await Product.findOne({ slug: payload.slug });
  if (existingProduct) {
    const error = new Error('Product already exists');
    error.statusCode = 409;
    throw error;
  }

  return Product.create(payload);
}

async function updateProduct(id, payload) {
  const product = await Product.findById(id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  if (payload.category) {
    const categoryExists = await Category.findById(payload.category);
    if (!categoryExists) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }
  }

  Object.assign(product, payload);
  return product.save();
}

async function deleteProduct(id) {
  const product = await Product.findById(id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  product.isActive = false;
  return product.save();
}

module.exports = { listProducts, getProductById, getActiveProductById, createProduct, updateProduct, deleteProduct };
