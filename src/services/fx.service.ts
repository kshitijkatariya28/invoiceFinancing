import axios from 'axios';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';

const BASE_URL = `${API_BASE_URL}/api/v1/fx`;

export interface FxFeeLedgerCreate {
  user_id: string;
  conversion_type: string;
  base_amount: number;
  quote_amount: number;
  base_currency: string;
  quote_currency: string;
  fee_percentage: number;
  fee_amount: number;
  notes?: string;
}

export interface FxFeeLedgerUpdate {
  fee_percentage?: number;
  fee_amount?: number;
  notes?: string;
}

export interface FxFeeLedgerOut extends FxFeeLedgerCreate {
  id: string;
  created_at: string;
  updated_at: string;
}

export class FxService {
  static async createFxFeeLedger(payload: FxFeeLedgerCreate): Promise<FxFeeLedgerOut> {
    try {
      const response = await axios.post(`${API_BASE_URL}/`, payload);
      return response.data;
    } catch (error: any) {
      console.error('FxService.createFxFeeLedger failed:', error);
      throw new Error(
        error?.response?.data?.detail || 'Failed to create FX fee ledger'
      );
    }
  }

  static async getFxFeeLedgerById(fxId: string): Promise<FxFeeLedgerOut> {
    try {
      const response = await axios.get(`${API_BASE_URL}/${fxId}`);
      return response.data;
    } catch (error: any) {
      console.error('FxService.getFxFeeLedgerById failed:', error);
      if (error?.response?.status === 404) {
        throw new Error('FX fee ledger not found');
      }
      throw new Error(error?.response?.data?.detail || 'Failed to fetch FX fee ledger');
    }
  }

  static async listFxFeeLedgers(
    userId?: string,
    conversionType?: string
  ): Promise<FxFeeLedgerOut[]> {
    try {
      const params: Record<string, string> = {};
      if (userId) params.user_id = userId;
      if (conversionType) params.conversion_type = conversionType;

      const response = await axios.get(`${API_BASE_URL}/`, { params });
      return response.data;
    } catch (error: any) {
      console.error('FxService.listFxFeeLedgers failed:', error);
      throw new Error(
        error?.response?.data?.detail || 'Failed to list FX fee ledgers'
      );
    }
  }

  static async updateFxFeeLedger(
    fxId: string,
    payload: FxFeeLedgerUpdate
  ): Promise<FxFeeLedgerOut> {
    try {
      const response = await axios.patch(`${API_BASE_URL}/${fxId}`, payload);
      return response.data;
    } catch (error: any) {
      console.error('FxService.updateFxFeeLedger failed:', error);
      if (error?.response?.status === 404) {
        throw new Error('FX fee ledger not found');
      }
      throw new Error(error?.response?.data?.detail || 'Failed to update FX fee ledger');
    }
  }

  static async getAllSupportedCurrencies(){

    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/currencies-details`, {headers: {"Authorization": `Bearer ${token}`}});

      return response;

    } catch (error) {

      console.log(error);

      throw error;
      
    }

  }

}
