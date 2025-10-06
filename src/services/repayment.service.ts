// src/services/repayment.service.ts

import axios from 'axios';
import {
  RepaymentCreate,
  RepaymentUpdate,
  RepaymentOut,
} from '@/schemas/repayment';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/repayments`;

export class RepaymentService {
  private static getAuthHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`,
      },
    };
  }

  /**
   * Create a new repayment entry (DB)
   */
  static async createRepayment(payload: RepaymentCreate): Promise<RepaymentOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[RepaymentService] Failed to create repayment:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create repayment');
    }
  }

  /**
   * Retrieve repayment by ID
   */
  static async getRepayment(repaymentId: string): Promise<RepaymentOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${repaymentId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[RepaymentService] Failed to fetch repayment ${repaymentId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to retrieve repayment');
    }
  }

  /**
   * List repayments with optional filters
   */
  static async listRepayments(params?: {
    invoice_id?: string;
    payer_id?: string;
  }): Promise<RepaymentOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/`, {
        withCredentials: true,
        params,
      });
      return response.data;
    } catch (error: any) {
      console.error('[RepaymentService] Failed to list repayments:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch repayments');
    }
  }

  /**
   * Update an existing repayment
   */
  static async updateRepayment(
    repaymentId: string,
    payload: RepaymentUpdate
  ): Promise<RepaymentOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.put(`${BASE_URL}/${repaymentId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[RepaymentService] Failed to update repayment ${repaymentId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update repayment');
    }
  }

  /**
   * Delete a repayment (Admin only)
   */
  static async deleteRepayment(repaymentId: string): Promise<void> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      await axios.delete(`${BASE_URL}/${repaymentId}`, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
    } catch (error: any) {
      console.error(`[RepaymentService] Failed to delete repayment ${repaymentId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete repayment');
    }
  }

  // ---------------------------------------------
  // ON-CHAIN Repayment Escrow Interactions
  // ---------------------------------------------

  /**
   * Deposit on-chain repayment (Buyer only)
   */
  static async depositOnChain(
    invoiceId: string,
    lockPeriod: number,
    amountWei: number
  ): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(
        `${BASE_URL}/onchain/deposit`, {},
        {
          withCredentials: true, headers: {
            'X-CSRF-Token': csrfToken,
          }, params: { invoice_id: invoiceId, lock_period: lockPeriod, amount_wei: amountWei }
        },

      );
      return response.data;
    } catch (error: any) {
      console.error('[RepaymentService] Failed to deposit on-chain:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to deposit repayment on-chain');
    }
  }

  /**
   * Release to financier (Admin only)
   */
  static async releaseToFinancier(
    invoiceId: string,
    recipient: string
  ): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(
        `${BASE_URL}/onchain/release`, {},
        {
          withCredentials: true, headers: {
            'X-CSRF-Token': csrfToken,
          }, params: { invoice_id: invoiceId, recipient }
        },

      );
      return response.data;
    } catch (error: any) {
      console.error('[RepaymentService] Failed to release to financier:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to release to financier');
    }
  }

  /**
   * Refund to payer (Admin only)
   */
  static async refundToPayer(
    invoiceId: string,
    payer: string
  ): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(
        `${BASE_URL}/onchain/refund`, {},
        {
          withCredentials: true, headers: {
            'X-CSRF-Token': csrfToken,
          }, params: { invoice_id: invoiceId, payer }
        },

      );
      return response.data;
    } catch (error: any) {
      console.error('[RepaymentService] Failed to refund to payer:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to refund to payer');
    }
  }

  /**
   * Get on-chain escrow info
   */
  static async getEscrowInfo(invoiceId: string): Promise<any> {
    try {
      const response = await axios.get(`${BASE_URL}/onchain/${invoiceId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[RepaymentService] Failed to get escrow info:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch escrow info');
    }
  }

  /**
   * Get deposited amount for invoice
   */
  static async getDepositedAmount(invoiceId: string): Promise<{ amount: string }> {
    try {
      const response = await axios.get(`${BASE_URL}/onchain/${invoiceId}/amount`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[RepaymentService] Failed to get deposited amount:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch deposited amount');
    }
  }

  /**
   * Get settlement timestamp
   */
  static async getSettlementTime(invoiceId: string): Promise<{ settlement_time: number }> {
    try {
      const response = await axios.get(`${BASE_URL}/onchain/${invoiceId}/settle`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[RepaymentService] Failed to get settlement time:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch settlement time');
    }
  }
}
