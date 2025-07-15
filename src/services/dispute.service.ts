// src/services/dispute.service.ts

import axios from 'axios';
import {
  DisputeCreate,
  DisputeUpdate,
  DisputeOut,
} from '@/schemas/dispute';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';

const BASE_URL = `${API_BASE_URL}/api/v1/disputes`;

export class DisputeService {
  private static getAuthHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`,
      },
    };
  }

  // Create a dispute (DB + on-chain)
  static async createDispute(payload: DisputeCreate): Promise<DisputeOut> {
    try {
      const response = await axios.post(BASE_URL, payload, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to create dispute:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create dispute');
    }
  }

  // Get a dispute by ID
  static async getDisputeById(disputeId: string): Promise<DisputeOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${disputeId}`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to fetch dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch dispute');
    }
  }

  // Update a dispute
  static async updateDispute(disputeId: string, payload: DisputeUpdate): Promise<DisputeOut> {
    try {
      const response = await axios.put(`${BASE_URL}/${disputeId}`, payload, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to update dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update dispute');
    }
  }

  // List disputes by user ID
  static async listDisputesForUser(userId: string): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/user/${userId}`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to list disputes for user ${userId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch user disputes');
    }
  }

  // List disputes by invoice ID
  static async listDisputesForInvoice(invoiceId: string): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/invoice/${invoiceId}`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to list disputes for invoice ${invoiceId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch invoice disputes');
    }
  }

  // Resolve dispute (on-chain)
  static async resolveDisputeOnChain(disputeId: number, resolution: string): Promise<{ tx_hash: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/${disputeId}/resolve`, { resolution }, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to resolve dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to resolve dispute on-chain');
    }
  }

  // Cancel dispute (on-chain)
  static async cancelDisputeOnChain(disputeId: number): Promise<{ tx_hash: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/${disputeId}/cancel`, {}, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to cancel dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to cancel dispute on-chain');
    }
  }

  // Get dispute on-chain data
  static async getDisputeOnChain(disputeId: number): Promise<any> {
    try {
      const response = await axios.get(`${BASE_URL}/${disputeId}/onchain`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to fetch on-chain data for dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch on-chain dispute data');
    }
  }

  // Optional: List all disputes (if implemented in backend)
  static async listAllDisputes(): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/all`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to list all disputes:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch all disputes');
    }
  }

  // Optional: Fetch current user's disputes (if route available)
  static async getMyDisputes(): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/me`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to fetch my disputes:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch my disputes');
    }
  }
}
