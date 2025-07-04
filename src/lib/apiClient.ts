// src/lib/apiClient.ts

import axios, { AxiosInstance } from 'axios';
import Router from 'next/router';

let accessToken: string | null = null;

/**
 * Set the token from AuthContext or other logic
 */
export const setAuthToken = (token: string | null) => {
  accessToken = token;
};

const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || '/api',
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add Authorization header
apiClient.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    console.error('[apiClient] Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for centralized error handling
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error?.response?.status;

    // Optional: Handle unauthorized access globally
    if (status === 401) {
      console.warn('[apiClient] Unauthorized – Redirecting to login');
      // Optionally clear token here
      setAuthToken(null);
      Router.push('/auth/login');
    }

    // Optionally: Add refresh token flow here
    // if (status === 401 && !error.config.__isRetryRequest) {
    //   try {
    //     const refreshResponse = await axios.post('/api/auth/refresh', {
    //       refresh_token: getRefreshToken(),
    //     });
    //     const newAccessToken = refreshResponse.data.access_token;
    //     setAuthToken(newAccessToken);
    //     error.config.headers['Authorization'] = `Bearer ${newAccessToken}`;
    //     error.config.__isRetryRequest = true;
    //     return apiClient(error.config);
    //   } catch (refreshError) {
    //     console.error('Token refresh failed', refreshError);
    //     Router.push('/auth/login');
    //   }
    // }

    console.error('[apiClient] Response Error:', error?.response || error?.message);
    return Promise.reject(error);
  }
);

export default apiClient;
