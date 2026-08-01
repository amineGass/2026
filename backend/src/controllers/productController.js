const { listProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../services/productService');
const { validateProductInput } = require('../validators/productValidator');
const mongoose = require('mongoose');

async function getAllProducts(req, res) {
  try {
    const products = await listProducts(req.query);
    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Failed to fetch products' });
  }
}

async function getProduct(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid product id' });
    }

    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Failed to fetch product' });
  }
}

async function create(req, res) {
  try {
    const validation = validateProductInput(req.body);
    if (validation.errors.length) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const product = await createProduct(validation.normalized);
    return res.status(201).json({ success: true, data: product });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || 'Failed to create product' });
  }
}

async function update(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid product id' });
    }

    const validation = validateProductInput(req.body);
    if (validation.errors.length) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const product = await updateProduct(req.params.id, validation.normalized);
    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || 'Failed to update product' });
  }
}

async function remove(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid product id' });
    }

    const product = await deleteProduct(req.params.id);
    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || 'Failed to delete product' });
  }
}

module.exports = { getAllProducts, getProduct, create, update, remove };