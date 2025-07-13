// src/services/fee.service.ts

import axios from 'axios';
import {
  PlatformFeeCreate,
  PlatformFeeUpdate,
  PlatformFeeOut,

} from '@/schemas/fee';
import { getAccessToken } from '@/lib/authHelpers';

import { API_BASE_URL } from '@/lib/constants';

const BASE_URL = `${API_BASE_URL}/api/v1/fees`;

export class FeeService {
  /**
   * Create a new platform fee configuration.
   */
  static async createPlatformFee(payload: PlatformFeeCreate): Promise<PlatformFeeOut> {
    try {
      const token = getAccessToken();

      const response = await axios.post(`${BASE_URL}/`, payload, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to create fee:', error);
      const message = error?.response?.data?.detail || 'Failed to create platform fee';
      throw new Error(message);
    }
  }

  /**
   * Fetch a fee configuration by its ID.
   */
  static async getPlatformFeeById(feeId: string): Promise<PlatformFeeOut> {
    try {

      const token = getAccessToken();
      
      const response = await axios.get(`${BASE_URL}/${feeId}`, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[FeeService] Failed to get fee ${feeId}:`, error);
      const message = error?.response?.data?.detail || 'Failed to retrieve platform fee';
      throw new Error(message);
    }
  }

  /**
   * List all platform fees with optional filters.
   */
  static async listPlatformFees(params?: {
    is_active?: boolean;
    role?: string;
    scope?: string;
  }): Promise<PlatformFeeOut[]> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/`, {headers: {"Authorization": `Bearer ${token}`}, params });
      return response.data;
    } catch (error: any) {
      console.error('[FeeService] Failed to list fees:', error);
      const message = error?.response?.data?.detail || 'Failed to fetch platform fees';
      throw new Error(message);
    }
  }

  /**
   * Update a fee configuration by ID (PATCH).
   */
  static async updatePlatformFee(
    feeId: string,
    payload: PlatformFeeUpdate
  ): Promise<PlatformFeeOut> {
    try {
      const token = getAccessToken();

      const response = await axios.patch(`${BASE_URL}/${feeId}`, payload, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[FeeService] Failed to update fee ${feeId}:`, error);
      const message = error?.response?.data?.detail || 'Failed to update platform fee';
      throw new Error(message);
    }
  }

  /**
   * Soft-delete (deactivate) a fee by ID.
   */
  static async deactivatePlatformFee(feeId: string): Promise<PlatformFeeOut> {
    try {
      const token = getAccessToken();

      const response = await axios.post(`${BASE_URL}/${feeId}/deactivate`, {}, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[FeeService] Failed to deactivate fee ${feeId}:`, error);
      const message = error?.response?.data?.detail || 'Failed to deactivate platform fee';
      throw new Error(message);
    }
  }

  //   static async getFeeConfig(): Promise<FeeConfig> {
  //   try {
  //     const response = await axios.get(`${BASE_URL}/config`);
  //     return response.data;
  //   } catch (error) {
  //     console.error('[FeeService] Failed to fetch fee config:', error);
  //     throw new Error('Failed to load fee configuration');
  //   }
  // }

  // static async updateFeeConfig(payload: FeeConfig): Promise<FeeConfig> {
  //   try {
  //     const response = await axios.put(`${BASE_URL}/config`, payload);
  //     return response.data;
  //   } catch (error) {
  //     console.error('[FeeService] Failed to update fee config:', error);
  //     throw new Error('Failed to update fee configuration');
  //   }
  // }
}
