import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteProduct, getProductCategories, getProducts, updateProductStock } from '@/services/productService'
import type { Product } from '@/types/product'

export const productKeys = {
  all: ['products'] as const,
  list: () => [...productKeys.all, 'list'] as const,
  categories: () => [...productKeys.all, 'categories'] as const,
}

export function useProducts() {
  return useQuery({ queryKey: productKeys.list(), queryFn: getProducts })
}

export function useProductCategories() {
  return useQuery({ queryKey: productKeys.categories(), queryFn: getProductCategories, staleTime: Infinity })
}

interface ToggleStockVars {
  id: string
  inStock: boolean
}

export function useToggleProductStock() {
  const queryClient = useQueryClient()
  const key = productKeys.list()

  return useMutation({
    mutationFn: ({ id, inStock }: ToggleStockVars) => updateProductStock(id, inStock),
    onMutate: async ({ id, inStock }) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<Product[]>(key)
      queryClient.setQueryData<Product[]>(key, (old) => old?.map((p) => (p.id === id ? { ...p, inStock } : p)))
      return { previous }
    },
    onError: (_error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: key }),
  })
}

export function useDeleteProduct() {
  const queryClient = useQueryClient()
  const key = productKeys.list()

  return useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<Product[]>(key)
      queryClient.setQueryData<Product[]>(key, (old) => old?.filter((p) => p.id !== id))
      return { previous }
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: key }),
  })
}
