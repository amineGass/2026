import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Product, ProductPayload } from '../types/product.types';
import { createProduct, deleteProduct, fetchProduct, fetchProductFromQr, fetchProducts, ProductsResponse, updateProduct } from '../services/productService';

export function useProducts(params?: Record<string, string | number | undefined>) {
  const normalizedParams = Object.fromEntries(
    Object.entries(params || {}).filter(([, value]) => value !== undefined && value !== null && value !== '')
  );

  return useInfiniteQuery<ProductsResponse>({
    queryKey: ['products', normalizedParams],
    queryFn: ({ pageParam = 0 }) => fetchProducts({ ...normalizedParams, skip: Number(pageParam), limit: 6 }),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.skip + lastPage.products.length : undefined),
    initialPageParam: 0
  });
}

export function useProduct(id: string) {
  return useQuery<Product>({
    queryKey: ['products', id],
    queryFn: () => fetchProduct(id),
    enabled: Boolean(id)
  });
}

export function useQrProductLookup() {
  return useMutation({
    mutationFn: (productId: string) => fetchProductFromQr(productId)
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    }
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ProductPayload }) => updateProduct(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    }
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    }
  });
}
