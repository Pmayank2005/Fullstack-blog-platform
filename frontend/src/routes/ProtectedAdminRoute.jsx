import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

function AuthSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background-theme">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-sm text-text-secondary-theme font-medium">Loading...</p>
      </div>
    </div>
  );
}

export function ProtectedAdminRoute({ children }) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  if (isLoading) return <AuthSpinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/posts" replace />;

  return children;
}
