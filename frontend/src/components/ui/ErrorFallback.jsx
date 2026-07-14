import { AlertTriangle } from 'lucide-react';
import Button from './Button.jsx';

export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)' }}>
        <AlertTriangle className="w-8 h-8 text-red-400" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary-theme mb-2">
        Something went wrong
      </h3>
      <p className="text-text-secondary-theme max-w-md mb-2">
        An unexpected error occurred. Please try again.
      </p>
      {error?.message && (
        <pre className="text-xs text-red-400/70 rounded-lg p-3 mb-6 max-w-md overflow-auto"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
          {error.message}
        </pre>
      )}
      <Button onClick={resetErrorBoundary} variant="secondary">
        Try Again
      </Button>
    </div>
  );
}
