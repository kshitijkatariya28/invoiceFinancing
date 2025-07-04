'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import {
  LoginRequest,
  OTPLoginRequest,
  Web3LoginRequest,
  TokenResponse,
} from '@/schemas/auth';
import { UserOut } from '@/schemas/user';
import { AuthService } from '@/services/auth.service';
import { UserService } from '@/services/user.service';

interface AuthContextType {
  user: UserOut | null;
  token: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
  login: (payload: LoginRequest) => Promise<void>;
  loginWithOtp: (payload: OTPLoginRequest) => Promise<void>;
  loginWithWeb3: (payload: Web3LoginRequest) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  isAdmin: boolean;
  isFinancier: boolean;
  isSupplier: boolean;
  isBuyer: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserOut | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const setAxiosAuthHeader = (token: string | null) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  const storeTokens = (access: string, refresh: string) => {
    localStorage.setItem('auth_token', access);
    localStorage.setItem('refresh_token', refresh);
    setToken(access);
    setRefreshToken(refresh);
    setAxiosAuthHeader(access);
  };

  const clearTokens = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    setToken(null);
    setRefreshToken(null);
    setAxiosAuthHeader(null);
  };

  const fetchUser = useCallback(async () => {
    try {
      const profile = await UserService.getProfile();
      setUser(profile);
    } catch (err) {
      console.error('[AuthContext] Failed to load user profile:', err);
      setUser(null);
      clearTokens();
    }
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      setLoading(true);
      const storedToken = localStorage.getItem('auth_token');
      const storedRefresh = localStorage.getItem('refresh_token');
      if (storedToken && storedRefresh) {
        setToken(storedToken);
        setRefreshToken(storedRefresh);
        setAxiosAuthHeader(storedToken);
        await fetchUser();
      }
      setLoading(false);
    };
    initAuth();
  }, [fetchUser]);

  const login = async (payload: LoginRequest) => {
    try {
      setError(null);
      setLoading(true);
      const res: TokenResponse = await AuthService.loginUser(payload);
      storeTokens(res.access_token, res.refresh_token);
      await fetchUser();
      router.push('/dashboard');
    } catch (err: any) {
      console.error('[AuthContext] Login failed:', err);
      setError(err?.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const loginWithOtp = async (payload: OTPLoginRequest) => {
    try {
      setError(null);
      setLoading(true);
      const res: TokenResponse = await AuthService.loginWithOtp(payload);
      storeTokens(res.access_token, res.refresh_token);
      await fetchUser();
      router.push('/dashboard');
    } catch (err: any) {
      console.error('[AuthContext] OTP login failed:', err);
      setError(err?.response?.data?.detail || 'OTP login failed');
    } finally {
      setLoading(false);
    }
  };

  const loginWithWeb3 = async (payload: Web3LoginRequest) => {
    try {
      setError(null);
      setLoading(true);
      const res: TokenResponse = await AuthService.loginWithWeb3(payload);
      storeTokens(res.access_token, res.refresh_token);
      await fetchUser();
      router.push('/dashboard');
    } catch (err: any) {
      console.error('[AuthContext] Web3 login failed:', err);
      setError(err?.response?.data?.detail || 'Web3 login failed');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearTokens();
    setUser(null);
    router.push('/login');
  };

  const refreshUser = async () => {
    setLoading(true);
    await fetchUser();
    setLoading(false);
  };

  const isAdmin = user?.role === 'Admin';
  const isFinancier = user?.role === 'Financier';
  const isSupplier = user?.role === 'Supplier';
  const isBuyer = user?.role === 'Buyer';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        refreshToken,
        loading,
        error,
        login,
        loginWithOtp,
        loginWithWeb3,
        logout,
        refreshUser,
        isAdmin,
        isFinancier,
        isSupplier,
        isBuyer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};
