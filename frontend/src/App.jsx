import { Routes } from './routes/index'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { Toaster } from 'react-hot-toast'
import { ErrorBoundary } from 'react-error-boundary'
import ErrorFallback from './components/ui/ErrorFallback'
import './theme.css'

export default function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <ThemeProvider>
        <AuthProvider>
          <Routes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'rgba(10, 25, 41, 0.85)',
                backdropFilter: 'blur(24px) saturate(1.4)',
                WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
                color: '#f0f6ff',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '1rem',
                fontSize: '0.875rem',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
              },
              success: {
                iconTheme: {
                  primary: '#3B82F6',
                  secondary: '#f0f6ff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#f0f6ff',
                },
              },
            }}
          />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
