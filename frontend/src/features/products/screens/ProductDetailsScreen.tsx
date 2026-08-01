import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useProduct } from '../hooks/useProducts';

interface ProductDetailsRoute {
  params?: { productId?: string };
}

interface ProductDetailsScreenProps {
  route?: ProductDetailsRoute;
}

export default function ProductDetailsScreen({ route }: ProductDetailsScreenProps) {
  const productId = route?.params?.productId ?? '';
  const { data: product, isLoading, isError } = useProduct(productId);

  if (isLoading) {
    return <View style={styles.centered}><Text>Loading product...</Text></View>;
  }

  if (isError || !product) {
    return <View style={styles.centered}><Text>Unable to load this product.</Text></View>;
  }

  const categoryName = typeof product.category === 'string' ? product.category : product.category?.name || 'Uncategorized';

  return (
    <View style={styles.container}>
      {product.imageUrl ? <Image source={{ uri: product.imageUrl }} style={styles.image} /> : null}
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.label}>Category: {categoryName}</Text>
      <Text style={styles.label}>Stock: {product.stock}</Text>
      <Text style={styles.description}>{product.description}</Text>
      <Text style={styles.cartNotice}>Cart functionality will be available in a future update.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  image: { width: '100%', height: 240, borderRadius: 12, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 8 },
  price: { fontSize: 20, fontWeight: '600', color: '#2563eb', marginBottom: 12 },
  label: { marginBottom: 8, color: '#374151' },
  description: { fontSize: 16, lineHeight: 24, marginTop: 8 },
  cartNotice: { marginTop: 24, color: '#6b7280', fontStyle: 'italic' }
});
