const mongoose = require('mongoose');
const { MONGO_URI } = require('./env');

async function connectToDatabase() {
  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }

  const configuredUri = MONGO_URI?.trim();
  if (!configuredUri) {
    const error = new Error('[database] MONGO_URI is not set. Configure it before starting the backend.');
    error.code = 'MONGO_URI_MISSING';
    throw error;
  }

  try {
    await mongoose.connect(configuredUri);
    console.log('[database] Connected to MongoDB successfully.');
    return mongoose.connection;
  } catch (error) {
    console.error(`[database] MongoDB connection failed: ${error.message}`);
    throw error;
  }
}

async function seedInitialData() {
  const Category = require('../models/categoryModel');
  const Product = require('../models/productModel');

  const existingCategories = await Category.countDocuments();
  if (existingCategories > 0) {
    return;
  }

  const [electronics, fashion, home] = await Category.create([
    {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Smart devices and everyday tech.',
      imageUrl: '',
      isActive: true
    },
    {
      name: 'Fashion',
      slug: 'fashion',
      description: 'Everyday style essentials.',
      imageUrl: '',
      isActive: true
    },
    {
      name: 'Home',
      slug: 'home',
      description: 'Comfort and practical living items.',
      imageUrl: '',
      isActive: true
    }
  ]);

  await Product.create([
    {
      name: 'Aurora Smart Lamp',
      slug: 'aurora-smart-lamp',
      description: 'A compact lamp with ambient color control.',
      price: 79.99,
      stock: 12,
      imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
      category: electronics._id,
      isActive: true
    },
    {
      name: 'Harbor Tote Bag',
      slug: 'harbor-tote-bag',
      description: 'A durable everyday tote with room for essentials.',
      price: 34.5,
      stock: 8,
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      category: fashion._id,
      isActive: true
    },
    {
      name: 'Luma Ceramic Mug',
      slug: 'luma-ceramic-mug',
      description: 'A sleek ceramic mug for coffee or tea.',
      price: 18.0,
      stock: 20,
      imageUrl: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80',
      category: home._id,
      isActive: true
    }
  ]);
}

async function initializeDatabase() {
  await connectToDatabase();
  await seedInitialData();
}

module.exports = {
  connectToDatabase,
  initializeDatabase,
  seedInitialData
};
