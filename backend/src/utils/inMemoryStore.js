const crypto = require('crypto');

const state = {
  users: [],
  categories: [],
  products: []
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createId() {
  return crypto.randomUUID();
}

function normalizeEmail(email) {
  return typeof email === 'string' ? email.trim().toLowerCase() : '';
}

function listUsers() {
  return clone(state.users);
}

function findUserByEmail(email) {
  const normalizedEmail = normalizeEmail(email);
  return state.users.find((user) => user.email === normalizedEmail) || null;
}

function createUser(payload) {
  const existingUser = findUserByEmail(payload.email);
  if (existingUser) {
    const error = new Error('User already exists');
    error.statusCode = 409;
    throw error;
  }

  const user = {
    _id: createId(),
    name: payload.name,
    email: normalizeEmail(payload.email),
    password: payload.password,
    role: payload.role || 'customer',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  state.users.push(user);
  return clone(user);
}

function listCategories() {
  return clone(state.categories.filter((category) => category.isActive).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
}

function getCategoryById(id) {
  return clone(state.categories.find((category) => category._id === id) || null);
}

function createCategory(payload) {
  const existingCategory = state.categories.find((category) => category.slug === payload.slug || category.name === payload.name);
  if (existingCategory) {
    const error = new Error('Category already exists');
    error.statusCode = 409;
    throw error;
  }

  const category = {
    _id: createId(),
    name: payload.name,
    slug: payload.slug,
    description: payload.description || '',
    imageUrl: payload.imageUrl || '',
    isActive: true,
    parentCategory: payload.parentCategory || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  state.categories.push(category);
  return clone(category);
}

function updateCategory(id, payload) {
  const category = state.categories.find((item) => item._id === id);
  if (!category) {
    const error = new Error('Category not found');
    error.statusCode = 404;
    throw error;
  }

  Object.assign(category, payload, { updatedAt: new Date().toISOString() });
  return clone(category);
}

function deleteCategory(id) {
  const category = state.categories.find((item) => item._id === id);
  if (!category) {
    const error = new Error('Category not found');
    error.statusCode = 404;
    throw error;
  }

  category.isActive = false;
  category.updatedAt = new Date().toISOString();
  return clone(category);
}

function listProducts(filters = {}) {
  const allProducts = state.products.filter((product) => product.isActive);
  let filteredProducts = [...allProducts];

  if (filters.search) {
    const regex = new RegExp(filters.search, 'i');
    filteredProducts = filteredProducts.filter((product) => regex.test(product.name) || regex.test(product.description) || regex.test(product.slug));
  }

  if (filters.category) {
    filteredProducts = filteredProducts.filter((product) => product.category === filters.category);
  }

  if (filters.minPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price >= Number(filters.minPrice));
  }

  if (filters.maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price <= Number(filters.maxPrice));
  }

  if (filters.inStock === 'true') {
    filteredProducts = filteredProducts.filter((product) => product.stock > 0);
  }

  filteredProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const limit = Math.min(Math.max(Number(filters.limit) || 8, 1), 50);
  const skip = Math.max(Number(filters.skip) || 0, 0);
  const pagedProducts = filteredProducts.slice(skip, skip + limit);

  return {
    products: clone(pagedProducts),
    total: filteredProducts.length,
    limit,
    skip,
    hasMore: skip + pagedProducts.length < filteredProducts.length
  };
}

function getProductById(id) {
  return clone(state.products.find((product) => product._id === id) || null);
}

function getActiveProductById(id) {
  const product = state.products.find((item) => item._id === id && item.isActive);
  return clone(product || null);
}

function createProduct(payload) {
  const existingProduct = state.products.find((product) => product.slug === payload.slug);
  if (existingProduct) {
    const error = new Error('Product already exists');
    error.statusCode = 409;
    throw error;
  }

  const category = state.categories.find((item) => item._id === payload.category);
  if (!category) {
    const error = new Error('Category not found');
    error.statusCode = 404;
    throw error;
  }

  const product = {
    _id: createId(),
    name: payload.name,
    slug: payload.slug,
    description: payload.description,
    price: payload.price,
    stock: payload.stock,
    imageUrl: payload.imageUrl || '',
    category: payload.category,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  state.products.push(product);
  return clone(product);
}

function updateProduct(id, payload) {
  const product = state.products.find((item) => item._id === id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  Object.assign(product, payload, { updatedAt: new Date().toISOString() });
  return clone(product);
}

function deleteProduct(id) {
  const product = state.products.find((item) => item._id === id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  product.isActive = false;
  product.updatedAt = new Date().toISOString();
  return clone(product);
}

function resetStore() {
  state.users = [];
  state.categories = [];
  state.products = [];
}

function seedInitialData() {
  if (state.categories.length || state.products.length) {
    return;
  }

  const electronics = createCategory({ name: 'Electronics', slug: 'electronics', description: 'Smart devices and everyday tech.' });
  const fashion = createCategory({ name: 'Fashion', slug: 'fashion', description: 'Everyday style essentials.' });
  const home = createCategory({ name: 'Home', slug: 'home', description: 'Comfort and practical living items.' });

  createProduct({
    name: 'Aurora Smart Lamp',
    slug: 'aurora-smart-lamp',
    description: 'A compact lamp with ambient color control.',
    price: 79.99,
    stock: 12,
    imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
    category: electronics._id,
    isActive: true
  });

  createProduct({
    name: 'Harbor Tote Bag',
    slug: 'harbor-tote-bag',
    description: 'A durable everyday tote with room for essentials.',
    price: 34.5,
    stock: 8,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    category: fashion._id,
    isActive: true
  });

  createProduct({
    name: 'Luma Ceramic Mug',
    slug: 'luma-ceramic-mug',
    description: 'A sleek ceramic mug for coffee or tea.',
    price: 18.0,
    stock: 20,
    imageUrl: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80',
    category: home._id,
    isActive: true
  });
}

module.exports = {
  createUser,
  findUserByEmail,
  listUsers,
  listCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  listProducts,
  getProductById,
  getActiveProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  resetStore,
  seedInitialData
};
