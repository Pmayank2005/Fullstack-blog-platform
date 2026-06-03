import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.jsx'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2,       // 2 minutes — data is "fresh" for this long
      gcTime: 1000 * 60 * 10,          // 10 minutes — unused cache is garbage collected
      retry: 1,                         // Retry failed requests once (not 3 times)
      refetchOnWindowFocus: false,      // Don't refetch when user tabs back
    },
    mutations: {
      retry: 0,                         // Never auto-retry mutations
    },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
)