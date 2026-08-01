function validateCategoryInput({ name, slug, description, imageUrl }) {
  const errors = [];
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const normalizedSlug = typeof slug === 'string' ? slug.trim().toLowerCase() : '';
  const normalizedDescription = typeof description === 'string' ? description.trim() : '';
  const normalizedImageUrl = typeof imageUrl === 'string' ? imageUrl.trim() : '';

  if (!normalizedName || normalizedName.length < 2) {
    errors.push('Category name must be at least 2 characters.');
  }

  if (!normalizedSlug || !/^[a-z0-9-]+$/.test(normalizedSlug)) {
    errors.push('Slug must be lowercase, URL-friendly, and contain only letters, numbers, or hyphens.');
  }

  if (normalizedDescription && normalizedDescription.length > 300) {
    errors.push('Description must be 300 characters or less.');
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
      imageUrl: normalizedImageUrl
    }
  };
}

module.exports = { validateCategoryInput };
