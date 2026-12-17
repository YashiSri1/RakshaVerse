import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import BrandLogo from '../ui/BrandLogo';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isAuthChecking } = useApp();
  const location = useLocation();

  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdf9f6] px-4">
        <BrandLogo to="/" darkText showTagline size="lg" />
        <div className="mt-6 flex items-center gap-3 text-sm font-medium text-[#5c436b]">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#662e82] border-t-transparent" />
          <span>Verifying your secure session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
