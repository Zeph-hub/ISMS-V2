import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';

// permission optional string or array
export function ProtectedRoute({ children, requiredPermission }) {
  const { user, permissions } = useContext(AuthContext);
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (requiredPermission) {
    const has = Array.isArray(requiredPermission)
      ? requiredPermission.every((p) => permissions.includes(p))
      : permissions.includes(requiredPermission);
    if (!has) {
      return <Navigate to="/" replace />; // unauthorized -> dashboard
    }
  }
  return children;
}
