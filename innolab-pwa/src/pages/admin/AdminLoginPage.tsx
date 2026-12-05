import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useLab } from '../../context/LabContext';

export const AdminLoginPage: React.FC = () => {
  const { isAuthenticated, authLoading } = useLab();
  const location = useLocation();

  if (authLoading) return null;

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const from =
    (location.state as { from?: string } | null)?.from || '/admin/dashboard';

  return <Navigate to="/login" replace state={{ from }} />;
};
