// src/services/finance.service.ts

import axios, { AxiosResponse } from 'axios';
import {
  FinanceBidCreate,
  FinanceBidUpdate,
  FinanceBidOut,
  TokenizedInvoicePoolCreate,
  TokenizedInvoicePoolUpdate,
  TokenizedInvoicePoolOut,
  FinanceRequestOut,
  FinanceRequestCreate,
  InvoiceFinance,
  FinanceBidBasic,
  BidCreate,
  BidResponse,
  AcceptBid,
} from '@/schemas/finance';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/finance`;

export class FinanceService {
  private static getAuthHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`,
      },
    };
  }

  // -------------------------------
  // Finance Bids
  // -------------------------------
  static async createFinanceBid(payload: FinanceBidCreate): Promise<FinanceBidOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/bids`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Create bid failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create finance bid');
    }
  }

  static async getFinanceBidById(bidId: string): Promise<FinanceBidOut> {
    try {
      const response = await axios.get(`${BASE_URL}/bids/${bidId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Get bid ${bidId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch finance bid');
    }
  }

  static async listFinanceBids(params?: {
    invoice_id?: string;
    status?: string;
  }): Promise<FinanceBidOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/get-bids`, {
        withCredentials: true,
        params,
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] List bids failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to list finance bids');
    }
  }

  static async getFinanceDetails(finance_id: string): Promise<FinanceBidOut | void> {

    try {

      const response = await axios.get(`${BASE_URL}/get_finance`, {
        withCredentials: true,
        params: { Finance_id: finance_id }
      });

      return response?.data;

    } catch (error) {

      console.log(error);

      throw error;

    }

  }

  static async updateFinanceBid(bidId: string, payload: FinanceBidUpdate): Promise<FinanceBidOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.patch(`${BASE_URL}/bids/${bidId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Update bid ${bidId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update finance bid');
    }
  }

  // -------------------------------
  // Tokenized Invoice Pools
  // -------------------------------
  static async createTokenizedInvoicePool(payload: TokenizedInvoicePoolCreate): Promise<TokenizedInvoicePoolOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/token-pools`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Create tokenized pool failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create tokenized pool');
    }
  }

  static async getTokenizedInvoicePoolById(poolId: string): Promise<TokenizedInvoicePoolOut> {
    try {
      const response = await axios.get(`${BASE_URL}/token-pools/${poolId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Get token pool ${poolId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch tokenized invoice pool');
    }
  }

  static async listTokenizedInvoicePools(params?: {
    invoice_id?: string;
    status?: string;
  }): Promise<TokenizedInvoicePoolOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/token-pools`, {
        withCredentials: true,
        params,
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] List tokenized pools failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to list tokenized invoice pools');
    }
  }

  static async updateTokenizedInvoicePool(poolId: string, payload: TokenizedInvoicePoolUpdate): Promise<TokenizedInvoicePoolOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.patch(`${BASE_URL}/token-pools/${poolId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Update token pool ${poolId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update tokenized invoice pool');
    }
  }

  // -------------------------------
  // Finance Requests (Custom Extension)
  // -------------------------------
  static async createRequest(payload: FinanceRequestCreate): Promise<FinanceRequestOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/requests`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Create request failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create finance request');
    }
  }

  static async getAllFinanceRequests(): Promise<FinanceRequestOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/requests`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Failed to get finance requests:', error);
      throw new Error('Failed to fetch finance requests');
    }
  }

  static async getAllFinanceBids(): Promise<FinanceBidOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/bids`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Failed to get finance bids:', error);
      throw new Error('Failed to fetch finance bids');
    }
  }

  // -------------------------------
  // On-Chain Finance Pool Operations
  // -------------------------------
  static async depositToPool(amountWei: number): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/onchain/deposit`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        }, params: { amount_wei: amountWei }
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Deposit to pool failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to deposit to pool');
    }
  }

  static async withdrawFromPool(amountWei: number): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/onchain/withdraw`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        }, params: { amount_wei: amountWei }
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Withdraw from pool failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to withdraw from pool');
    }
  }

  static async allocateFundsToBorrower(
    invoiceId: string,
    borrower: string,
    amountWei: number
  ): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/onchain/allocate`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        }, params: {

          invoice_id: invoiceId.trim(),
          borrower,
          amount_wei: amountWei,

        }
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Fund allocation failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to allocate funds to borrower');
    }
  }

  static async repayFunds(invoiceId: string, amountWei: number): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/onchain/repay`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        }, params: {
          invoice_id: invoiceId,
          amount_wei: amountWei,
        }
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Repayment failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to repay');
    }
  }

  static async getPoolBalance(): Promise<{ pool_balance: string }> {
    try {
      const response = await axios.get(`${BASE_URL}/onchain/balance`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Failed to get pool balance:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to get pool balance');
    }
  }

  static async getOutstandingDebt(invoiceId: string): Promise<{ outstanding_debt: string }> {
    try {
      const response = await axios.get(`${BASE_URL}/onchain/${invoiceId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Failed to get outstanding debt:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to get outstanding debt');
    }
  }

  // Add to src/services/finance.service.ts

  static async getFinancesByInvoiceId(invoiceId: string): Promise<InvoiceFinance[]> {
    try {
      const response = await axios.get(`${BASE_URL}/bids/invoice/${invoiceId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[FinanceService] Failed to fetch bids for invoice ${invoiceId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch invoice bids');
    }
  }


  static async getBidsByFinanceId(financeId: string): Promise<FinanceBidBasic[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/Bids/finance/${financeId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Failed to fetch bids by finance ID:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch bids');
    }
  }

  static async createSimpleBid(payload: BidCreate): Promise<BidResponse> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${API_BASE_URL}/Bids/`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Failed to create simple bid:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create simple bid');
    }
  }

  static async acceptBid(payload: AcceptBid): Promise<AxiosResponse> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${API_BASE_URL}/Bids/accept`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        }, params: { ...payload }
      });
      return response.data;
    } catch (error: any) {
      console.error('[FinanceService] Failed to create simple bid:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create simple bid');
    }
  }

  static async verifyAcceptedBidPayment(order_id: string): Promise<AxiosResponse | void> {

    try {
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.post(`${API_BASE_URL}/Bids/verify`, {}, {
        params: { order_id }, withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });

      return response?.data;

    } catch (error) {

      console.log(error);

      throw error;

    }

  }
}


