// src/services/dispute.service.ts

import axios, { AxiosResponse } from 'axios';
import {
  DisputeCreate,
  DisputeUpdate,
  DisputeOut,
  DisputeAwaitingDecisionFile,
  DisputeDecision,
  AllDisputesForAUser,
  AvailableAgainstParty,
} from '@/schemas/dispute';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/disputes`;

export class DisputeService {
  private static getAuthHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`,
      },
    };
  }

  //exists
  static async createDispute(payload: FormData): Promise<DisputeOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      // const response = await axios.post(`${BASE_URL}`, payload, {withCredentials: true});
      const response = await axios.post(`${API_BASE_URL}/disputes/`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to create dispute:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create dispute');
    }
  }

  //exists
  static async getDisputeById(disputeId: string): Promise<DisputeOut> {
    try {
      // const response = await axios.get(`${BASE_URL}/${disputeId}`, {withCredentials: true});
      const response = await axios.get(`${API_BASE_URL}/disputes/${disputeId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to fetch dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch dispute');
    }
  }

  //exists
  static async updateDispute(disputeId: string, payload: DisputeUpdate): Promise<DisputeOut> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      // const response = await axios.put(`${BASE_URL}/${disputeId}`, payload, {withCredentials: true});
      const response = await axios.put(`${API_BASE_URL}/disputes/${disputeId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to update dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update dispute');
    }
  }

  //exists
  static async listDisputesForUser(userId: string): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/user/${userId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to list disputes for user ${userId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch user disputes');
    }
  }

  //exists
  static async listDisputesForInvoice(invoiceId: string): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/invoice/${invoiceId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to list disputes for invoice ${invoiceId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch invoice disputes');
    }
  }

  //exists
  static async resolveDisputeOnChain(disputeId: number, resolution: string): Promise<{ tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/${disputeId}/resolve`, { resolution }, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to resolve dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to resolve dispute on-chain');
    }
  }

  //exists
  static async cancelDisputeOnChain(disputeId: number): Promise<{ tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      // const response = await axios.post(`${BASE_URL}/${disputeId}/cancel`, {}, {withCredentials: true});
      const response = await axios.post(`${API_BASE_URL}/disputes/${disputeId}/cancel`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to cancel dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to cancel dispute on-chain');
    }
  }

  //exists
  static async getDisputeOnChain(disputeId: string): Promise<any> {
    try {
      // const response = await axios.get(`${BASE_URL}/${disputeId}/onchain`, {withCredentials: true});
      const response = await axios.get(`${API_BASE_URL}/disputes/${disputeId}/onchain`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to fetch on-chain data for dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch on-chain dispute data');
    }
  }

  //decide whether should be here or not
  static async listAllDisputes(): Promise<DisputeOut[]> {
    try {
      // const response = await axios.get(`${BASE_URL}/onchain/details-data`, {withCredentials: true});
      const response = await axios.get(`${API_BASE_URL}/disputes/onchain/details-data`, { withCredentials: true });
      return response.data.disputes;
    } catch (error: any) {
      console.error('[DisputeService] Failed to list all disputes:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch all disputes');
    }
  }

  //decide whether should be here or not
  static async getMyDisputes(): Promise<AllDisputesForAUser> {
    try {
      const response = await axios.get(`${API_BASE_URL}/disputes/my-dispute-summary`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to fetch my disputes:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch my disputes');
    }
  }

  static async assignOppositeParty(dispute_id: string, new_opposite_username: string): Promise<AxiosResponse | void> {

    try {

      const csrfToken = getCSRFToken('csrf_token');


      const body = {

        new_opposite_username,
        dispute_id

      }

      const response = await axios.post(`${API_BASE_URL}/disputes/assign-opposite-party`, body, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });

      return response?.data;

    } catch (error) {

      console.log(error);

    }

  }

  static async getAvailableAgainstParties(dispute_id: string): Promise<AvailableAgainstParty | void> {

    try {

      const response = await axios.get(`${API_BASE_URL}/disputes/available-against-parties`, { params: { dispute_id }, withCredentials: true });

      return response?.data;

    } catch (error) {

      console.log(error);

      throw error;

    }

  }


  // 1. Reopen Dispute (On-Chain)
  static async reopenDisputeOnChain(disputeId: number): Promise<{ tx_hash: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      // const response = await axios.post(`${BASE_URL}/${disputeId}/reopen`, {}, {withCredentials: true});
      const response = await axios.post(`${API_BASE_URL}/disputes/${disputeId}/reopen`, {}, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to reopen dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to reopen dispute on-chain');
    }
  }

  // 2. Add Resolver
  static async addResolver(address: string): Promise<{ status: string }> {
    try {

      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/add-resolver`, address, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to add resolver:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to add resolver');
    }
  }

  // 3. Remove Resolver
  static async removeResolver(address: string): Promise<{ status: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/remove-resolver`, address, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to remove resolver:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to remove resolver');
    }
  }

  // 4. Set Expiry Duration
  static async setExpiryDuration(durationInSeconds: number): Promise<{ status: string }> {
    try {

      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/set-expiry`, durationInSeconds, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to set expiry duration:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to set expiry duration');
    }
  }

  // 5. Transfer Ownership
  static async transferOwnership(newOwnerAddress: string): Promise<{ status: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const response = await axios.post(`${BASE_URL}/transfer-ownership`, newOwnerAddress, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to transfer ownership:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to transfer ownership');
    }
  }

  // 6. Get All Disputes (On-Chain)
  static async getAllDisputesOnChain(): Promise<any> {
    try {
      const response = await axios.get(`${BASE_URL}/all/onchain`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to fetch all disputes on-chain:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch on-chain disputes');
    }
  }

  // 7. Check If Resolver
  static async isResolver(address: string): Promise<{ is_resolver: boolean }> {
    try {
      const response = await axios.get(`${BASE_URL}/is-resolver/${address}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to check resolver status for ${address}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to check resolver status');
    }
  }

  // 8. Get Dispute Counter
  static async getDisputeCounter(): Promise<{ counter: number }> {
    try {
      const response = await axios.get(`${BASE_URL}/counter`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to fetch dispute counter:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch dispute counter');
    }
  }

  // 9. Get Expiry Duration
  static async getExpiryDuration(): Promise<{ expiry_duration: number }> {
    try {
      const response = await axios.get(`${BASE_URL}/expiry`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to fetch expiry duration:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch expiry duration');
    }
  }

  // 10. Get Contract Owner
  static async getContractOwner(): Promise<{ owner: string }> {
    try {
      const response = await axios.get(`${BASE_URL}/owner`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to fetch contract owner:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch contract owner');
    }
  }

  static async submitCounterEvidence(dispute_id: string, body: FormData): Promise<AxiosResponse | void> {

    try {
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.post(`${API_BASE_URL}/disputes/${dispute_id}/counter-evidence`, body, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });

      return response?.data;

    } catch (error: any) {

      console.log(error);

      throw new Error(error?.response?.data?.detail || "Failed to get all dispute notifications")

    }

  }

  static async getDisputesAwaitingDecisionFiles(): Promise<DisputeAwaitingDecisionFile[]> {
    const url = `${API_BASE_URL}/disputes/admin/disputes-awaiting-decision-files`;
    try {
      const response = await axios.get(url, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to fetch disputes awaiting decision files:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch disputes awaiting decision files');
    }
  }

  static async submitDecision(disputeId: string, data: DisputeDecision) {

    const url: string = `${API_BASE_URL}/disputes/${disputeId}/admin-decision-with-blockchain`
    const csrfToken = getCSRFToken('csrf_token');

    const response = await axios.post(url, null, {
      params: data, withCredentials: true, headers: {
        'X-CSRF-Token': csrfToken,
      },
    }

    );
    return response.data;
  };


}



