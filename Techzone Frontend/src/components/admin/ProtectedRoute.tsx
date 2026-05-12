import { Navigate, useLocation } from 'react-router-dom';
import { useAdmin, AdminPermissions } from '../../contexts/AdminContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  permission?: keyof AdminPermissions;
}

export function ProtectedRoute({ children, permission }: ProtectedRouteProps) {
  const { admin, loading, hasPermission } = useAdmin();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!admin) {
    // Redirect to login page but save the attempted location
    return <Navigate to="/admin" state={{ from: location }} replace />;
  }

  if (permission && !hasPermission(permission)) {
    // Redirect to not authorized screen
    return <Navigate to="/admin/unauthorized" replace />;
  }

  return <>{children}</>;
}

