import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { AuthError } from '@/lib/authError'
import { handleSessionError } from '@/lib/sessionSync'

const MAX_RETRIES = 3

export const queryClient: QueryClient = new QueryClient({
  queryCache: new QueryCache({ onError: (error) => handleSessionError(error, queryClient) }),
  mutationCache: new MutationCache({ onError: (error) => handleSessionError(error, queryClient) }),
  defaultOptions: {
    // Нэвтрэлтийн алдаа давтахад өөрчлөгдөхгүй тул шууд харуулна.
    queries: { retry: (failureCount, error) => !(error instanceof AuthError) && failureCount < MAX_RETRIES },
  },
})
