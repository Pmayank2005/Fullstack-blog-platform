import { AlertTriangle } from 'lucide-react';
import Button from './Button.jsx';

export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
        <AlertTriangle className="w-8 h-8 text-red-400" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary-theme mb-2">
        Something went wrong
      </h3>
      <p className="text-text-secondary-theme max-w-md mb-2">
        An unexpected error occurred. Please try again.
      </p>
      {error?.message && (
        <pre className="text-xs text-red-400/70 bg-background-theme/50 border border-border-theme rounded-lg p-3 mb-6 max-w-md overflow-auto">
          {error.message}
        </pre>
      )}
      <Button onClick={resetErrorBoundary} variant="secondary">
        Try Again
      </Button>
    </div>
  );
}
