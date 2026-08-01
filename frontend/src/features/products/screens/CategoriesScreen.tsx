import React, { useState } from 'react';
import { Alert, View, Text, TextInput, Button, ScrollView, StyleSheet } from 'react-native';
import { Category } from '../types/category.types';
import { useCategories, useCreateCategory, useDeleteCategory, useUpdateCategory } from '../hooks/useCategories';

export default function CategoriesScreen() {
  const { data: categories = [], isLoading } = useCategories();
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Helper to convert text to a clean URL slug
  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleNameChange = (text: string) => {
    setName(text);
    // Auto-generate slug only if we are creating or haven't manually modified it heavily
    if (!editingId) {
      setSlug(slugify(text));
    }
  };

  const handleSave = () => {
    if (!name || !slug) {
      return Alert.alert('Required', 'Name and Slug are required.');
    }

    if (editingId) {
      updateCategory.mutate(
        { id: editingId, payload: { name, slug, description } },
        {
          onSuccess: () => clearForm()
        }
      );
    } else {
      createCategory.mutate(
        { name, slug, description },
        {
          onSuccess: () => clearForm()
        }
      );
    }
  };

  const startEdit = (category: Category) => {
    const id = category._id || category.id;
    if (id) {
      setEditingId(id);
      setName(category.name);
      setSlug(category.slug);
      setDescription(category.description || '');
    }
  };

  const clearForm = () => {
    setEditingId(null);
    setName('');
    setSlug('');
    setDescription('');
  };

  const handleDelete = (id: string) => {
    deleteCategory.mutate(id);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{editingId ? 'Edit Category' : 'Create Category'}</Text>
      
      <TextInput 
        style={styles.input} 
        placeholder="Category Name" 
        value={name} 
        onChangeText={handleNameChange} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Slug (e.g., electronic-devices)" 
        value={slug} 
        onChangeText={(text) => setSlug(slugify(text))} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Description" 
        value={description} 
        onChangeText={setDescription} 
        multiline
      />
      
      <View style={styles.actions}>
        <Button title={editingId ? "Save Changes" : "Create Category"} onPress={handleSave} />
        {editingId && <Button title="Cancel" color="#666" onPress={clearForm} />}
      </View>

      <Text style={[styles.title, { marginTop: 24 }]}>Existing Categories</Text>
      {isLoading ? <Text>Loading...</Text> : null}

      {categories.map((category: Category) => {
        const id = category._id || category.id;
        return (
          <View key={id} style={styles.card}>
            <Text style={styles.cardTitle}>{category.name}</Text>
            <Text style={styles.slugText}>Slug: {category.slug}</Text>
            {category.description ? <Text style={styles.descText}>{category.description}</Text> : null}
            
            <View style={styles.actions}>
              <Button title="Edit" onPress={() => startEdit(category)} />
              <Button title="Delete" color="red" onPress={() => id && handleDelete(id)} />
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, marginBottom: 12, borderRadius: 8, backgroundColor: '#fafafa' },
  card: { padding: 14, borderWidth: 1, borderColor: '#eef0f2', borderRadius: 8, marginBottom: 12, backgroundColor: '#fdfdfd' },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
  slugText: { color: '#888', fontSize: 12, marginBottom: 4 },
  descText: { color: '#444', fontSize: 14, marginBottom: 8 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 4 }
});