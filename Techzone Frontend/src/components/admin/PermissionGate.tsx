import React from 'react';
import { useAdmin, AdminPermissions } from '../../contexts/AdminContext';

interface PermissionGateProps {
  children: React.ReactNode;
  permission: keyof AdminPermissions;
  fallback?: React.ReactNode;
}

/**
 * A wrapper component that only renders its children if the current admin
 * has the specified permission.
 */
export function PermissionGate({ children, permission, fallback = null }: PermissionGateProps) {
  const { hasPermission } = useAdmin();

  if (hasPermission(permission)) {
    return <>{children}</>;
  }

  return <>{fallback}</>;
}

