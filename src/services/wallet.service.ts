// src/services/wallet.service.ts

import axios from 'axios';
import {
  WalletCreate,
  WalletUpdate,
  WalletOut,
  WalletTransferRequest,
  WalletInitRequest,
  WalletBalance,
} from '@/schemas/wallet';

import { API_BASE_URL } from '@/lib/constants';

const BASE_URL = `${API_BASE_URL}/api/v1/wallets`;

export class WalletService {
  /**
   * Create a wallet for a user-token pair.
   */
  static async createWallet(payload: WalletCreate): Promise<WalletOut> {
    try {
      const res = await axios.post(BASE_URL, payload);
      return res.data;
    } catch (error: any) {
      console.error('[WalletService] createWallet:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create wallet');
    }
  }

  /**
   * Fetch wallet by ID
   */
  static async getWallet(walletId: string): Promise<WalletOut> {
    try {
      const res = await axios.get(`${BASE_URL}/${walletId}`);
      return res.data;
    } catch (error: any) {
      console.error('[WalletService] getWallet:', error);
      if (error?.response?.status === 403) throw new Error('Unauthorized to access this wallet');
      throw new Error(error?.response?.data?.detail || 'Failed to fetch wallet');
    }
  }

  /**
   * Update wallet by ID (admin only)
   */
  static async updateWallet(walletId: string, data: WalletUpdate): Promise<WalletOut> {
    try {
      const res = await axios.put(`${BASE_URL}/${walletId}`, data);
      return res.data;
    } catch (error: any) {
      console.error('[WalletService] updateWallet:', error);
      if (error?.response?.status === 403) throw new Error('Only admins can update wallet balances');
      throw new Error(error?.response?.data?.detail || 'Failed to update wallet');
    }
  }

  /**
   * List all wallets for a given user
   */
  static async getUserWallets(userId: string): Promise<WalletOut[]> {
    try {
      const res = await axios.get(`${BASE_URL}/user/${userId}`);
      return res.data;
    } catch (error: any) {
      console.error('[WalletService] getUserWallets:', error);
      if (error?.response?.status === 403) throw new Error('Not authorized to view wallets of another user');
      throw new Error(error?.response?.data?.detail || 'Failed to fetch user wallets');
    }
  }

  /**
   * Initialize wallets for a user (admin only)
   */
  static async autoCreateWallets(request: WalletInitRequest): Promise<{ message: string }> {
    try {
      const res = await axios.post(`${BASE_URL}/init`, request);
      return res.data;
    } catch (error: any) {
      console.error('[WalletService] autoCreateWallets:', error);
      if (error?.response?.status === 403) throw new Error('Only admins can initialize wallets');
      throw new Error(error?.response?.data?.detail || 'Failed to initialize wallets');
    }
  }

  /**
   * Internal balance transfer between wallets (admin only)
   */
  static async transferBalance(request: WalletTransferRequest): Promise<{ success: boolean }> {
    try {
      const res = await axios.post(`${BASE_URL}/transfer`, request);
      return res.data;
    } catch (error: any) {
      console.error('[WalletService] transferBalance:', error);
      if (error?.response?.status === 403) throw new Error('Only admins can perform internal transfers');
      throw new Error(error?.response?.data?.detail || 'Internal transfer failed');
    }
  }

  static async getAllBalances(): Promise<WalletBalance[]> {
  try {
    const res = await axios.get(`${BASE_URL}/balances`);
    return res.data;
  } catch (error: any) {
    console.error('[WalletService] getAllBalances:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to fetch balances');
  }
}
}
