function validateProductInput({ name, slug, description, price, stock, category, imageUrl }) {
  const errors = [];
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const normalizedSlug = typeof slug === 'string' ? slug.trim().toLowerCase() : '';
  const normalizedDescription = typeof description === 'string' ? description.trim() : '';
  const normalizedImageUrl = typeof imageUrl === 'string' ? imageUrl.trim() : '';
  const normalizedPrice = Number(price);
  const normalizedStock = Number(stock);

  if (!normalizedName || normalizedName.length < 2) {
    errors.push('Product name must be at least 2 characters.');
  }

  if (!normalizedSlug || !/^[a-z0-9-]+$/.test(normalizedSlug)) {
    errors.push('Slug must be lowercase, URL-friendly, and contain only letters, numbers, or hyphens.');
  }

  if (!normalizedDescription || normalizedDescription.length < 10) {
    errors.push('Description must be at least 10 characters.');
  }

  if (!Number.isFinite(normalizedPrice) || normalizedPrice < 0) {
    errors.push('Price must be a non-negative number.');
  }

  if (!Number.isInteger(normalizedStock) || normalizedStock < 0) {
    errors.push('Stock must be a non-negative integer.');
  }

  if (!category) {
    errors.push('Category is required.');
  }

  if (normalizedImageUrl && !/^https?:\/\//i.test(normalizedImageUrl)) {
    errors.push('Image URL must be a valid http or https URL.');
  }

  return {
    errors,
    normalized: {
      name: normalizedName,
      slug: normalizedSlug,
      description: normalizedDescription,
      price: normalizedPrice,
      stock: normalizedStock,
      category,
      imageUrl: normalizedImageUrl
    }
  };
}

module.exports = { validateProductInput };