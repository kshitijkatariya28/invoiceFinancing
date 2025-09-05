import { useEffect, useState, useCallback } from 'react';
import { UserOut } from '@/schemas/user';
import { UserService } from '@/services/user.service';
import { useRouter } from 'next/navigation';
// import * as SecureStore from 'expo-secure-store'; // For React Native
// If using web, fallback to localStorage

const ACCESS_TOKEN_KEY = 'access_token';

export const useAuth = () => {
  const [user, setUser] = useState<UserOut | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Load token from storage
  const getToken = async (): Promise<string | null | void> => {
    try {
      // const token = await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
      if (typeof window === 'undefined') return;
      const token = localStorage.getItem(ACCESS_TOKEN_KEY);
      return token;
    } catch (err) {
      console.error('[useAuth] Failed to retrieve token:', err);
      return null;
    }
  };

  // Save token
  const setToken = async (token: string) => {
    try {
        if (typeof window === 'undefined') return;
      await localStorage.setItem(ACCESS_TOKEN_KEY, token);
    } catch (err) {
      console.error('[useAuth] Failed to save token:', err);
    }
  };

  // Remove token
  const clearToken = async () => {
    try {
        if (typeof window === 'undefined') return;
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      const userKey = user?.id || user?.email || 'default';
      localStorage.removeItem(`latestNotificationId_${userKey}`);

    } catch (err) {
      console.error('[useAuth] Failed to clear token:', err);
    }
  };

  const fetchUser = useCallback(async () => {
    setLoading(true);
    try {
      const profile = await UserService.getProfile();
      setUser(profile);
      setError(null);
    } catch (err: any) {
      console.error('[useAuth] Failed to fetch user profile:', err);
      setUser(null);
      setError('Unable to load user session');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (token: string) => {
    try {
      await setToken(token);
      await fetchUser();
      router.push('/dashboard');
    } catch (err) {
      console.error('[useAuth] Login failed:', err);
      setError('Login failed');
    }
  };

  const logout = async () => {
    try {
      await clearToken();
      setUser(null);
      router.push('/login');
    } catch (err) {
      console.error('[useAuth] Logout error:', err);
      setError('Logout failed');
    }
  };

  useEffect(() => {
      if (typeof window === 'undefined') return;
    const initialize = async () => {
      const token = await getToken();
      if (token) {
        await fetchUser();
      } else {
        setLoading(false);
      }
    };
    initialize();
  }, [fetchUser]);

  return {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    logout,
    refresh: fetchUser,
  };
};
