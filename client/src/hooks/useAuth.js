import { useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);

  useEffect(() => {
    if (context.token && !context.user) {
      context.loadUser();
    }
  }, [context.token]);

  return context;
};

export const useRequireAuth = () => {
  const auth = useAuth();

  useEffect(() => {
    if (!auth.isAuthenticated) {
      // Redirect to login
      window.location.href = '/login';
    }
  }, [auth.isAuthenticated]);

  return auth;
};

export const useRequireRole = (roles) => {
  const auth = useRequireAuth();

  if (auth.user && !roles.includes(auth.user.role)) {
    window.location.href = '/unauthorized';
  }

  return auth;
};
