import React from 'react';
import ProductDetailsScreen from '../../features/products/screens/ProductDetailsScreen';
import { useLocalSearchParams } from 'expo-router';

export default function ProductDetailsRoute() {
  const params = useLocalSearchParams<{ productId?: string }>();

  return <ProductDetailsScreen route={{ params: { productId: params.productId } }} />;
}
