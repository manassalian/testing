import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.tsx'
import './index.css'

// Configure React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes - data stays fresh
      gcTime: 30 * 60 * 1000,   // 30 minutes - cache retention (formerly cacheTime)
      retry: 1,                  // Retry failed requests once
      refetchOnWindowFocus: false, // Don't refetch on tab focus (optional)
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
    // Temporarily disabled StrictMode for debugging
    // <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    // </React.StrictMode>,
)
