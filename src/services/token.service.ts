// src/services/token.service.ts

import axios from 'axios';
import {
  TokenCreate,
  TokenRead,
  TokenUpdate,
} from '@/schemas/token';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/token`;

export class TokenService {
  /**
   * Create a new token
   */
  static async createToken(payload: TokenCreate): Promise<TokenRead> {
    try {
      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const res = await axios.post(`${BASE_URL}/`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return res.data;
    } catch (error: any) {
      console.error('[TokenService] Create Token Error:', error);
      const message = error?.response?.data?.detail || 'Failed to create token';
      if (error?.response?.status === 409) throw new Error(`Conflict: ${message}`);
      throw new Error(message);
    }
  }

  /**
   * List all tokens
   */
  static async listTokens(): Promise<TokenRead[]> {
    try {
      const token = getAccessToken();

      const res = await axios.get(BASE_URL, { withCredentials: true });
      return res.data;
    } catch (error: any) {
      console.error('[TokenService] List Tokens Error:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch tokens');
    }
  }

  /**
   * Get token by ID
   */
  static async getTokenById(tokenId: string): Promise<TokenRead> {
    try {
      const token = getAccessToken();

      const res = await axios.get(`${BASE_URL}/${tokenId}`, { withCredentials: true });
      return res.data;
    } catch (error: any) {
      console.error(`[TokenService] Get Token ${tokenId} Error:`, error);
      const message = error?.response?.data?.detail || 'Failed to fetch token';
      if (error?.response?.status === 404) throw new Error(`Not Found: ${message}`);
      throw new Error(message);
    }
  }

  /**
   * Update token by ID
   */
  static async updateToken(tokenId: string, payload: TokenUpdate): Promise<TokenRead> {
    try {

      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const res = await axios.put(`${BASE_URL}/${tokenId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return res.data;
    } catch (error: any) {
      console.error(`[TokenService] Update Token ${tokenId} Error:`, error);
      const message = error?.response?.data?.detail || 'Failed to update token';
      if (error?.response?.status === 404) throw new Error(`Not Found: ${message}`);
      if (error?.response?.status === 409) throw new Error(`Conflict: ${message}`);
      throw new Error(message);
    }
  }

  /**
   * Delete token by ID
   */
  static async deleteToken(tokenId: string): Promise<void> {
    try {

      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      await axios.delete(`${BASE_URL}/${tokenId}`, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
    } catch (error: any) {
      console.error(`[TokenService] Delete Token ${tokenId} Error:`, error);
      const message = error?.response?.data?.detail || 'Failed to delete token';
      if (error?.response?.status === 404) throw new Error(`Not Found: ${message}`);
      throw new Error(message);
    }
  }
}
