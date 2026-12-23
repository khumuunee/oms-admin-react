import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Product } from '@oms/shared/types/product'
import {
  addProductCategory,
  addProductOrigin,
  createProduct,
  deleteProduct,
  getProduct,
  getProductCategories,
  getProductOrigins,
  getProducts,
  updateProduct,
  updateProductStock,
} from '@/services/productService'
import type { ProductInput, ProductOptionKind } from '@/types/product'

export const productKeys = {
  all: ['products'] as const,
  list: () => [...productKeys.all, 'list'] as const,
  categories: () => [...productKeys.all, 'categories'] as const,
  origins: () => [...productKeys.all, 'origins'] as const,
  detail: (id: string) => [...productKeys.all, 'detail', id] as const,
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

export function useProduct(id: string) {
  return useQuery({ queryKey: productKeys.detail(id), queryFn: () => getProduct(id) })
}

export function useProductOrigins() {
  return useQuery({ queryKey: productKeys.origins(), queryFn: getProductOrigins, staleTime: Infinity })
}

export function useCreateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ProductInput) => createProduct(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: productKeys.list() }),
  })
}

interface UpdateProductVars {
  id: string
  input: ProductInput
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: UpdateProductVars) => updateProduct(id, input),
    onSuccess: (product) => {
      queryClient.setQueryData(productKeys.detail(product.id), product)
      return queryClient.invalidateQueries({ queryKey: productKeys.list() })
    },
  })
}

const optionApi = {
  category: { add: addProductCategory, key: productKeys.categories() },
  origin: { add: addProductOrigin, key: productKeys.origins() },
} as const

interface AddOptionVars {
  kind: ProductOptionKind
  name: string
}

/** Ангилал эсвэл улс нэмээд тухайн жагсаалтын cache-г шууд шинэчилнэ. */
export function useAddProductOption() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ kind, name }: AddOptionVars) => optionApi[kind].add(name),
    onSuccess: (name, { kind }) =>
      queryClient.setQueryData<string[]>(optionApi[kind].key, (old = []) =>
        old.includes(name) ? old : [...old, name],
      ),
  })
}
