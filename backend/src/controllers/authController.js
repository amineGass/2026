const { registerUser, loginUser } = require('../services/authService');
const { validateRegisterInput, validateLoginInput } = require('../validators/authValidator');

async function register(req, res) {
  try {
    const validation = validateRegisterInput(req.body);
    if (validation.errors.length) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const result = await registerUser(validation.normalized);
    return res.status(201).json({ success: true, data: result });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || 'Registration failed' });
  }
}

async function login(req, res) {
  try {
    const validation = validateLoginInput(req.body);
    if (validation.errors.length) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: validation.errors });
    }

    const result = await loginUser(validation.normalized);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    const status = error.statusCode || 500;
    return res.status(status).json({ success: false, message: error.message || 'Login failed' });
  }
}

module.exports = { register, login };
