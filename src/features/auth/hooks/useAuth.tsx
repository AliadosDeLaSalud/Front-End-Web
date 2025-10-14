import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { AuthState, LoginRequest, LoginResponse } from '../../../core/types/auth.types';
import { AuthService } from '../services/auth.service';

interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check for stored session on mount
    const token = AuthService.getStoredToken();
    const user = AuthService.getStoredUser();

    if (token && user) {
      setState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = async (credentials: LoginRequest) => {
    try {
      setError(null);
      setState((prev) => ({ ...prev, isLoading: true }));

      const data = await AuthService.login(credentials);
      AuthService.saveSession(data);

      setState({
        user: data,
        token: data.tokengenerate,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err: any) {
      setError(err.message);
      setState((prev) => ({ ...prev, isLoading: false }));
      throw err;
    }
  };

  const logout = async () => {
    await AuthService.logout();
    setState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
