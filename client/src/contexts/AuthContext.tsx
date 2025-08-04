import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const response = await fetch('/auth/me', {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      // For development without OAuth setup, set a mock user
      setUser({
        id: 'dev-user-1',
        googleId: 'dev-google-id-1',
        name: 'Demo User',
        email: 'demo@example.com',
        picture: 'https://via.placeholder.com/40x40/3B82F6/FFFFFF?text=D'
      });
    } finally {
      setLoading(false);
    }
  };

  const login = () => {
    // For development without OAuth setup, just set a mock user
    setUser({
      id: 'dev-user-1',
      googleId: 'dev-google-id-1',
      name: 'Demo User',
      email: 'demo@example.com',
      picture: 'https://via.placeholder.com/40x40/3B82F6/FFFFFF?text=D'
    });
  };

  const logout = () => {
    // For development without OAuth setup, just clear the user
    setUser(null);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    checkAuth
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 