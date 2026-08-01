import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse, User } from '../types/auth.types';
import { loginUser, registerUser } from '../services/authService';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, confirmPassword?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function persistAuthSession(response: AuthResponse) {
  await AsyncStorage.setItem('auth.token', response.token);
  await AsyncStorage.setItem('auth.user', JSON.stringify(response.user));
}

async function parseStoredUser() {
  const storedUser = await AsyncStorage.getItem('auth.user');
  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser) as User;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const restoreSession = async () => {
      const [storedToken, storedUser] = await Promise.all([
        AsyncStorage.getItem('auth.token'),
        parseStoredUser()
      ]);

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(storedUser);
        setIsAuthenticated(true);
      }
    };

    restoreSession();
  }, []);

  const login = async (email: string, password: string) => {
    const response: AuthResponse = await loginUser({ email, password });
    await persistAuthSession(response);
    setToken(response.token);
    setUser(response.user);
    setIsAuthenticated(true);
  };

  const register = async (name: string, email: string, password: string, confirmPassword?: string) => {
    const response: AuthResponse = await registerUser({ name, email, password, confirmPassword });
    await persistAuthSession(response);
    setToken(response.token);
    setUser(response.user);
    setIsAuthenticated(true);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('auth.token');
    await AsyncStorage.removeItem('auth.user');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = useMemo(
    () => ({ user, token, isAuthenticated, login, register, logout }),
    [user, token, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
