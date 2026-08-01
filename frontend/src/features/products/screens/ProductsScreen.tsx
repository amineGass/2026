import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Product } from '../types/product.types';
import { useProducts, useCreateProduct, useDeleteProduct, useUpdateProduct } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';

export default function ProductsScreen() {
  const [keywordInput, setKeywordInput] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [inStock, setInStock] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedKeyword(keywordInput), 350);
    return () => clearTimeout(timer);
  }, [keywordInput]);

  const params = useMemo(() => ({
    search: debouncedKeyword,
    category: selectedCategory,
    inStock,
    minPrice,
    maxPrice
  }), [debouncedKeyword, selectedCategory, inStock, minPrice, maxPrice]);

  const { data, isLoading, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useProducts(params);
  const products = data?.pages.flatMap((page) => page.products) ?? [];
  const { data: categories = [] } = useCategories();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSlug('');
    setDescription('');
    setPrice('');
    setStock('');
    setProductCategory('');
    setImageUrl('');
    setFormErrors([]);
  };

  const validateForm = () => {
    const errors: string[] = [];

    if (!name.trim() || name.trim().length < 2) {
      errors.push('Product name must be at least 2 characters.');
    }

    if (!slug.trim() || !/^[a-z0-9-]+$/.test(slug.trim())) {
      errors.push('Slug must be lowercase, URL-friendly, and contain only letters, numbers, or hyphens.');
    }

    if (!description.trim() || description.trim().length < 10) {
      errors.push('Description must be at least 10 characters.');
    }

    if (!price || Number.isNaN(Number(price)) || Number(price) < 0) {
      errors.push('Price must be a non-negative number.');
    }

    if (!stock || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
      errors.push('Stock must be a non-negative integer.');
    }

    if (!productCategory) {
      errors.push('Please select a category.');
    }

    if (imageUrl && !/^https?:\/\//i.test(imageUrl)) {
      errors.push('Image URL must be a valid http or https URL.');
    }

    return errors;
  };

  const handleCreate = () => {
    const errors = validateForm();
    if (errors.length) {
      setFormErrors(errors);
      setFeedback('Please fix the issues before creating a product.');
      return;
    }

    setFormErrors([]);
    setFeedback(null);

    createProduct.mutate({
      name: name.trim(),
      slug: slug.trim(),
      description: description.trim(),
      price: Number(price),
      stock: Number(stock),
      category: productCategory,
      imageUrl: imageUrl || undefined
    }, {
      onSuccess: () => {
        setFeedback('Product created successfully.');
        resetForm();
      },
      onError: (submitError: any) => {
        setFeedback(submitError?.message || 'Failed to create product.');
      }
    });
  };

  const handleUpdate = (id: string) => {
    const errors = validateForm();
    if (errors.length) {
      setFormErrors(errors);
      setFeedback('Please fix the issues before updating the product.');
      return;
    }

    setFormErrors([]);
    setFeedback(null);

    updateProduct.mutate({
      id,
      payload: {
        name: name.trim(),
        slug: slug.trim(),
        description: description.trim(),
        price: Number(price),
        stock: Number(stock),
        category: productCategory,
        imageUrl: imageUrl || undefined
      }
    }, {
      onSuccess: () => {
        setFeedback('Product updated successfully.');
        resetForm();
      },
      onError: (submitError: any) => {
        setFeedback(submitError?.message || 'Failed to update product.');
      }
    });
  };

  const handleDelete = (id: string) => {
    setFormErrors([]);
    setFeedback(null);
    deleteProduct.mutate(id, {
      onSuccess: () => {
        setFeedback('Product deleted successfully.');
      },
      onError: (submitError: any) => {
        setFeedback(submitError?.message || 'Failed to delete product.');
      }
    });
  };

  const startEdit = (product: Product) => {
    setEditingId(product._id || product.id || null);
    setName(product.name);
    setSlug(product.slug);
    setDescription(product.description);
    setPrice(String(product.price));
    setStock(String(product.stock));
    setProductCategory(typeof product.category === 'string' ? product.category : product.category?._id || '');
    setImageUrl(product.imageUrl || '');
    setFormErrors([]);
    setFeedback(null);
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const categoryName = typeof item.category === 'string' ? item.category : item.category?.name || 'Uncategorized';
    const imageSource = item.imageUrl ? { uri: item.imageUrl } : undefined;

    return (
      <View style={styles.card}>
        {imageSource ? (
          <Image source={imageSource} style={styles.productImage} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text>No image</Text>
          </View>
        )}
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text>{item.description}</Text>
        <Text>Category: {categoryName}</Text>
        <Text>Price: ${item.price}</Text>
        <Text>Stock: {item.stock}</Text>
        <View style={styles.actions}>
          <Button title="Edit" onPress={() => startEdit(item)} />
          <Button title="Delete" onPress={() => handleDelete(item._id || item.id || '')} />
        </View>
      </View>
    );
  };

  const renderEmptyState = () => {
    if (isLoading && !products.length) {
      return <Text style={styles.stateText}>Loading products...</Text>;
    }

    if (isError) {
      return <Text style={styles.stateText}>Unable to load products. Please try again.</Text>;
    }

    return <Text style={styles.stateText}>No products matched your search.</Text>;
  };

  const renderFooter = () => {
    if (!hasNextPage) {
      return products.length ? <Text style={styles.stateText}>You have reached the end of the results.</Text> : null;
    }

    if (isFetchingNextPage) {
      return <Text style={styles.stateText}>Loading more products...</Text>;
    }

    return null;
  };

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={products}
      keyExtractor={(item) => item._id || item.id || `${item.slug}-${item.name}`}
      renderItem={renderProduct}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      onEndReachedThreshold={0.3}
      ListHeaderComponent={(
        <View>
          <Text style={styles.title}>Products</Text>
          <TextInput style={styles.input} placeholder="Search by keyword" value={keywordInput} onChangeText={setKeywordInput} />
          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryList}>
            <TouchableOpacity
              style={[styles.categoryChip, !selectedCategory && styles.categoryChipSelected]}
              onPress={() => setSelectedCategory('')}
            >
              <Text style={[styles.categoryChipText, !selectedCategory && styles.categoryChipTextSelected]}>All</Text>
            </TouchableOpacity>
            {categories.length ? categories.map((categoryItem) => {
              const categoryId = categoryItem._id || categoryItem.id || '';
              const selected = selectedCategory === categoryId;
              return (
                <TouchableOpacity
                  key={categoryId}
                  style={[styles.categoryChip, selected && styles.categoryChipSelected]}
                  onPress={() => setSelectedCategory(categoryId)}
                >
                  <Text style={[styles.categoryChipText, selected && styles.categoryChipTextSelected]}>{categoryItem.name}</Text>
                </TouchableOpacity>
              );
            }) : <Text style={styles.helperText}>No categories available yet.</Text>}
          </View>

          <TextInput style={styles.input} placeholder="In stock only" value={inStock} onChangeText={setInStock} />
          <TextInput style={styles.input} placeholder="Min price" value={minPrice} onChangeText={setMinPrice} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Max price" value={maxPrice} onChangeText={setMaxPrice} keyboardType="numeric" />

          <Text style={styles.sectionTitle}>Product form</Text>
          {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}
          {formErrors.length ? (
            <View style={styles.errorBox}>
              {formErrors.map((error) => (
                <Text key={error} style={styles.errorText}>{error}</Text>
              ))}
            </View>
          ) : null}

          <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Slug" value={slug} onChangeText={setSlug} />
          <TextInput style={styles.input} placeholder="Description" value={description} onChangeText={setDescription} multiline />
          <TextInput style={styles.input} placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Stock" value={stock} onChangeText={setStock} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Image URL" value={imageUrl} onChangeText={setImageUrl} />
          {editingId ? (
            <View style={styles.actions}>
              <Button title="Update product" onPress={() => handleUpdate(editingId)} />
              <Button title="Cancel" onPress={resetForm} />
            </View>
          ) : (
            <Button title="Create product" onPress={handleCreate} />
          )}

          <Text style={styles.sectionTitle}>Results</Text>
        </View>
      )}
      ListEmptyComponent={renderEmptyState}
      ListFooterComponent={renderFooter}
    />
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 8, marginBottom: 8 },
  label: { fontWeight: '600', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, marginBottom: 12, borderRadius: 8 },
  card: { padding: 12, borderWidth: 1, borderColor: '#eee', borderRadius: 8, marginBottom: 12 },
  cardTitle: { fontWeight: '600', marginBottom: 4 },
  actions: { flexDirection: 'row', marginTop: 8 },
  helperText: { marginBottom: 4 },
  feedback: { marginBottom: 12, padding: 10, borderRadius: 8, backgroundColor: '#e8f5e9', color: '#2e7d32' },
  errorBox: { marginBottom: 12, padding: 10, borderRadius: 8, backgroundColor: '#ffebee' },
  errorText: { color: '#c62828', marginBottom: 4 },
  categoryList: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  categoryChip: { paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#ddd', borderRadius: 999, marginRight: 8, marginBottom: 8 },
  categoryChipSelected: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  categoryChipText: { color: '#111827' },
  categoryChipTextSelected: { color: '#fff' },
  productImage: { width: '100%', height: 140, borderRadius: 8, marginBottom: 8 },
  imagePlaceholder: { height: 140, borderRadius: 8, marginBottom: 8, backgroundColor: '#f3f4f6', justifyContent: 'center', alignItems: 'center' },
  stateText: { textAlign: 'center', paddingVertical: 16, color: '#6b7280' }
});
