// src/services/contract.service.ts

import axios from 'axios';
import {
  ContractCreate,
  ContractRead,
  ContractUpdate,
} from '@/schemas/contract';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/contracts`;



export class ContractService {
  static async createContract(payload: ContractCreate): Promise<ContractRead> {
    try {
      const token = getAccessToken();
const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.post(`${BASE_URL}/`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error) {
      console.error('[ContractService] Failed to create contract:', error);
      throw new Error('Failed to create contract');
    }
  }

  static async listContracts(): Promise<ContractRead[]> {
    try {

      const token = getAccessToken();
      const response = await axios.get(`${BASE_URL}/`, { withCredentials: true });
      return response.data;
    } catch (error) {
      console.error('[ContractService] Failed to list contracts:', error);
      throw new Error('Failed to fetch contract list');
    }
  }

  static async getContractById(contractId: string): Promise<ContractRead> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/${contractId}`, { withCredentials: true });
      return response.data;
    } catch (error) {
      console.error(`[ContractService] Failed to fetch contract ${contractId}:`, error);
      throw new Error('Failed to fetch contract details');
    }
  }

  static async updateContract(
    contractId: string,
    payload: ContractUpdate
  ): Promise<ContractRead> {
    try {
      const token = getAccessToken();
const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.put(`${BASE_URL}/${contractId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error) {
      console.error(`[ContractService] Failed to update contract ${contractId}:`, error);
      throw new Error('Failed to update contract');
    }
  }

  static async deleteContract(contractId: string): Promise<{ detail: string }> {
    try {
      const token = getAccessToken();
const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.delete(`${BASE_URL}/${contractId}`, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error) {
      console.error(`[ContractService] Failed to delete contract ${contractId}:`, error);
      throw new Error('Failed to delete contract');
    }
  }

  static async getMyContracts(): Promise<any[]> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/api/v1/contracts/me`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[ContractService] Failed to fetch my contracts:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch my contracts');
    }
  }
}
