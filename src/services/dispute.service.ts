// src/services/dispute.service.ts

import axios from 'axios';
import {
  DisputeCreate,
  DisputeUpdate,
  DisputeOut,
} from '@/schemas/dispute';

import { API_BASE_URL } from '@/lib/constants';

const BASE_URL = `${API_BASE_URL}/api/v1/disputes`;

export class DisputeService {
  static async createDispute(payload: DisputeCreate): Promise<DisputeOut> {
    try {
      const response = await axios.post(BASE_URL, payload);
      return response.data;
    } catch (error) {
      console.error('[DisputeService] Failed to create dispute:', error);
      throw new Error('Failed to create dispute');
    }
  }

  static async getDisputeById(disputeId: string): Promise<DisputeOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${disputeId}`);
      return response.data;
    } catch (error) {
      console.error(`[DisputeService] Failed to fetch dispute ${disputeId}:`, error);
      throw new Error('Failed to fetch dispute');
    }
  }

  static async updateDispute(
    disputeId: string,
    payload: DisputeUpdate
  ): Promise<DisputeOut> {
    try {
      const response = await axios.put(`${BASE_URL}/${disputeId}`, payload);
      return response.data;
    } catch (error) {
      console.error(`[DisputeService] Failed to update dispute ${disputeId}:`, error);
      throw new Error('Failed to update dispute');
    }
  }

  static async listDisputesForUser(userId: string): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error(`[DisputeService] Failed to list disputes for user ${userId}:`, error);
      throw new Error('Failed to fetch user disputes');
    }
  }

  static async listDisputesForInvoice(invoiceId: string): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/invoice/${invoiceId}`);
      return response.data;
    } catch (error) {
      console.error(`[DisputeService] Failed to list disputes for invoice ${invoiceId}:`, error);
      throw new Error('Failed to fetch invoice disputes');
    }
  }

  static async listAllDisputes(): Promise<DisputeOut[]> {
  try {
    const response = await axios.get(`${BASE_URL}/all`);
    return response.data;
  } catch (error) {
    console.error('[DisputeService] Failed to list all disputes:', error);
    throw new Error('Failed to fetch all disputes');
  }
}

static async getMyDisputes(): Promise<any[]> {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/disputes/me`);
    return response.data;
  } catch (error: any) {
    console.error('[DisputeService] Failed to fetch my disputes:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to fetch my disputes');
  }
}
}
