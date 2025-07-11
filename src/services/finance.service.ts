// src/services/finance.service.ts

import axios from 'axios';
import {
  FinanceBidCreate,
  FinanceBidUpdate,
  FinanceBidOut,
  TokenizedInvoicePoolCreate,
  TokenizedInvoicePoolUpdate,
  TokenizedInvoicePoolOut,
  FinanceRequestOut,
  FinanceRequestCreate,
} from '@/schemas/finance';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';

const BASE_URL = `${API_BASE_URL}/api/v1/finance`;

export class FinanceService {
  // -------------------------------
  // Finance Bids
  // -------------------------------

  static async createFinanceBid(payload: FinanceBidCreate): Promise<FinanceBidOut> {
    try {
      const token = getAccessToken();

      const response = await axios.post(`${BASE_URL}/bids`, payload, {headers:{"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Create bid failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create finance bid');
    }
  }

  static async getFinanceBidById(bidId: string): Promise<FinanceBidOut> {
    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/bids/${bidId}`, {headers:{"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Get bid ${bidId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch finance bid');
    }
  }

  static async listFinanceBids(params?: {
    invoice_id?: string;
    financier_id?: string;
    status?: string;
  }): Promise<FinanceBidOut[]> {
    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/bids`, {headers:{"Authorization": `Bearer ${token}`}, params });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] List bids failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to list finance bids');
    }
  }

  static async updateFinanceBid(
    bidId: string,
    payload: FinanceBidUpdate
  ): Promise<FinanceBidOut> {
    try {

      const token = getAccessToken();

      const response = await axios.patch(`${BASE_URL}/bids/${bidId}`, payload, {headers:{"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Update bid ${bidId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update finance bid');
    }
  }

  // -------------------------------
  // Tokenized Invoice Pools
  // -------------------------------

  static async createTokenizedInvoicePool(
    payload: TokenizedInvoicePoolCreate
  ): Promise<TokenizedInvoicePoolOut> {
    try {
      const token = getAccessToken();

      const response = await axios.post(`${BASE_URL}/token-pools`, payload, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Create tokenized pool failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create tokenized pool');
    }
  }

  static async getTokenizedInvoicePoolById(poolId: string): Promise<TokenizedInvoicePoolOut> {
    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/token-pools/${poolId}`, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Get token pool ${poolId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch tokenized invoice pool');
    }
  }

  static async listTokenizedInvoicePools(params?: {
    invoice_id?: string;
    listed_by?: string;
    status?: string;
  }): Promise<TokenizedInvoicePoolOut[]> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/token-pools`, { headers: {"Authorization": `Bearer ${token}`}, params });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] List tokenized pools failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to list tokenized invoice pools');
    }
  }

  static async updateTokenizedInvoicePool(
    poolId: string,
    payload: TokenizedInvoicePoolUpdate
  ): Promise<TokenizedInvoicePoolOut> {
    try {

      const token = getAccessToken();

      const response = await axios.patch(`${BASE_URL}/token-pools/${poolId}`, payload, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Update token pool ${poolId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update tokenized invoice pool');
    }
  }

   static async getAllFinanceRequests(): Promise<FinanceRequestOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/requests`);
      return response.data;
    } catch (error) {
      console.error('[FinanceService] Failed to get finance requests:', error);
      throw new Error('Failed to fetch finance requests');
    }
  }

  static async getAllFinanceBids(): Promise<FinanceBidOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/bids`);
      return response.data;
    } catch (error) {
      console.error('[FinanceService] Failed to get finance bids:', error);
      throw new Error('Failed to fetch finance bids');
    }
  }

  static async createRequest(payload: FinanceRequestCreate): Promise<FinanceRequestOut> {
  try {
    const response = await axios.post(`${BASE_URL}/requests`, payload);
    return response.data;
  } catch (error: any) {
    console.error('[FinanceService] Create request failed:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to create finance request');
  }
}

} 
