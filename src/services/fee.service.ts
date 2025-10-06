// src/services/fee.service.ts

import axios from 'axios';
import {
  PlatformFeeCreate,
  PlatformFeeUpdate,
  PlatformFeeOut,
} from '@/schemas/fee';
import { getAccessToken } from '@/lib/authHelpers';
import { API_BASE_URL } from '@/lib/constants';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/fees`;

export class FeeService {
  private static getAuthHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`,
      },
    };
  }

  /**
   * Create a new platform fee configuration.
   */
  static async createPlatformFee(payload: PlatformFeeCreate): Promise<PlatformFeeOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to create fee:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create platform fee');
    }
  }

  /**
   * Get platform fee configuration by ID.
   */
  static async getPlatformFeeById(feeId: string): Promise<PlatformFeeOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${feeId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[FeeService] Failed to get fee ${feeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to retrieve platform fee');
    }
  }

  /**
   * List all platform fee configurations with optional filters.
   */
  static async listPlatformFees(params?: {
    is_active?: boolean;
    role?: string;
    scope?: string;
  }): Promise<PlatformFeeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/`, {
        withCredentials: true,
        params,
      });
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to list fees:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch platform fees');
    }
  }

  /**
   * Update a platform fee configuration by ID.
   */
  static async updatePlatformFee(feeId: string, payload: PlatformFeeUpdate): Promise<PlatformFeeOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.patch(`${BASE_URL}/${feeId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[FeeService] Failed to update fee ${feeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update platform fee');
    }
  }

  /**
   * Deactivate (soft-delete) a platform fee by ID.
   */
  static async deactivatePlatformFee(feeId: string): Promise<PlatformFeeOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/${feeId}/deactivate`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[FeeService] Failed to deactivate fee ${feeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to deactivate platform fee');
    }
  }

  // -------------------------------------
  // Blockchain Operations
  // -------------------------------------

  /**
   * Distribute platform fees on-chain (Admin only).
   */
  static async distributeFees(
    recipients: string[],
    amounts: number[]
  ): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(
        `${BASE_URL}/distribute`,
        { recipients, amounts },
        {
          withCredentials: true, headers: {
            'X-CSRF-Token': csrfToken,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to distribute fees:', error);
      throw new Error(error?.response?.data?.detail || 'Fee distribution failed');
    }
  }

  /**
   * Sweep accumulated fees to treasury (Admin only).
   */
  static async sweepToTreasury(): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/sweep`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to sweep to treasury:', error);
      throw new Error(error?.response?.data?.detail || 'Sweep to treasury failed');
    }
  }

  /**
   * Set new treasury address (Admin only).
   */
  static async setTreasuryAddress(newAddress: string): Promise<{ status: string; tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(
        `${BASE_URL}/set-treasury`,
        {},
        {
          withCredentials: true, params: {
            new_address: newAddress, headers: {
              'X-CSRF-Token': csrfToken,
            },
          }
        }

      );
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to set treasury address:', error);
      throw new Error(error?.response?.data?.detail || 'Set treasury address failed');
    }
  }

  /**
   * Get current treasury address.
   */
  static async getTreasuryAddress(): Promise<{ treasury_address: string }> {
    try {
      const response = await axios.get(`${BASE_URL}/treasury-address`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to get treasury address:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch treasury address');
    }
  }

  /**
   * Get available undistributed platform fees.
   */
  static async getAvailableFees(): Promise<{ available_fees: string }> {
    try {
      const response = await axios.get(`${BASE_URL}/available`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to get available fees:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch available fees');
    }
  }
}
