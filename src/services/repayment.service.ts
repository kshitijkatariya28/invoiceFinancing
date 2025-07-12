// src/services/repayment.service.ts

import axios from 'axios';
import {
  RepaymentCreate,
  RepaymentUpdate,
  RepaymentOut,
} from '@/schemas/repayment';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';

const BASE_URL = `${API_BASE_URL}/api/v1/repayments`;

export class RepaymentService {
  /**
   * Create a new repayment entry
   */
  static async createRepayment(payload: RepaymentCreate): Promise<RepaymentOut> {
    try {

      const token = getAccessToken();
     
      const response = await axios.post(BASE_URL, payload,{headers: {"Authorization": `Bearer ${token}`}});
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
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/${repaymentId}`, {headers: {"Authorization": `Bearer ${token}`}});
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
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/`, {headers: {"Authorization": `Bearer ${token}`},params });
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
      const token = getAccessToken();

      const response = await axios.put(`${BASE_URL}/${repaymentId}`, payload,  {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[RepaymentService] Failed to update repayment ${repaymentId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update repayment');
    }
  }

  /**
   * Delete a repayment (admin only)
   */
  static async deleteRepayment(repaymentId: string): Promise<void> {
    try {

      const token = getAccessToken();

      await axios.delete(`${BASE_URL}/${repaymentId}`, {headers: {"Authorization": `Bearer ${token}`}});
    } catch (error: any) {
      console.error(`[RepaymentService] Failed to delete repayment ${repaymentId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete repayment');
    }
  }
}
