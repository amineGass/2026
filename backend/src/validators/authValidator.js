function validateRegisterInput({ name, email, password, confirmPassword }) {
  const errors = [];
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const trimmedPassword = typeof password === 'string' ? password : '';
  const trimmedConfirmPassword = typeof confirmPassword === 'string' ? confirmPassword : '';

  if (!trimmedName || trimmedName.length < 2) {
    errors.push('Name must be at least 2 characters.');
  }

  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.push('A valid email is required.');
  }

  if (!trimmedPassword || trimmedPassword.length < 8 || !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(trimmedPassword)) {
    errors.push('Password must be at least 8 characters and include uppercase, lowercase, and a number.');
  }

  if (trimmedPassword !== trimmedConfirmPassword) {
    errors.push('Passwords do not match.');
  }

  return {
    errors,
    normalized: {
      name: trimmedName,
      email: trimmedEmail,
      password: trimmedPassword,
      confirmPassword: trimmedConfirmPassword
    }
  };
}

function validateLoginInput({ email, password }) {
  const errors = [];
  const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const trimmedPassword = typeof password === 'string' ? password : '';

  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.push('A valid email is required.');
  }

  if (!trimmedPassword) {
    errors.push('Password is required.');
  }

  return { errors, normalized: { email: trimmedEmail, password: trimmedPassword } };
}

module.exports = { validateRegisterInput, validateLoginInput };
