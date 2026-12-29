import React, { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router';
import useAuthStore from '@/store/authStore';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = ({ children, role }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('userRole');
  const { profile, isLoading, error, fetchProfile, logout } = useAuthStore();

  // Fetch profile if we have a token but no profile yet
  useEffect(() => {
    if (token && !profile && !isLoading && !error) {
      fetchProfile();
    }
  }, [token, profile, isLoading, error, fetchProfile]);

  // Invalid/expired session: clear it and send the user to login
  useEffect(() => {
    if (token && error && !profile) {
      logout();
      navigate('/auth', { replace: true });
    }
  }, [token, error, profile, logout, navigate]);

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  if (role && role !== userRole) {
    return <Navigate to="/" replace />;
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
