import { useQuery } from '@tanstack/react-query'
import { getProductCategories, getProducts } from '@/services/productService'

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
