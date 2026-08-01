const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const { signToken } = require('../utils/jwt');

function buildAuthResult(user, token) {
  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    },
    token
  };
}

async function registerUser({ name, email, password }) {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const error = new Error('User already exists');
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: 'customer'
  });

  const token = signToken({ id: user._id, role: user.role, email: user.email });

  return buildAuthResult(user, token);
}

async function loginUser({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const token = signToken({ id: user._id, role: user.role, email: user.email });

  return buildAuthResult(user, token);
}

module.exports = { registerUser, loginUser };
