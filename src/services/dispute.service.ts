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

//exists
  static async createDispute(payload: DisputeCreate): Promise<DisputeOut> {
    try {
      // const response = await axios.post(`${BASE_URL}`, payload, this.getAuthHeaders());
      const response = await axios.post(`${API_BASE_URL}/disputes/`, payload, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to create dispute:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create dispute');
    }
  }

//exists
  static async getDisputeById(disputeId: string): Promise<DisputeOut> {
    try {
      // const response = await axios.get(`${BASE_URL}/${disputeId}`, this.getAuthHeaders());
      const response = await axios.get(`${API_BASE_URL}/disputes/${disputeId}`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to fetch dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch dispute');
    }
  }

//exists
  static async updateDispute(disputeId: string, payload: DisputeUpdate): Promise<DisputeOut> {
    try {
      // const response = await axios.put(`${BASE_URL}/${disputeId}`, payload, this.getAuthHeaders());
      const response = await axios.put(`${API_BASE_URL}/disputes/${disputeId}`, payload, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to update dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update dispute');
    }
  }

//exists
  static async listDisputesForUser(userId: string): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/user/${userId}`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to list disputes for user ${userId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch user disputes');
    }
  }

//exists
  static async listDisputesForInvoice(invoiceId: string): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/invoice/${invoiceId}`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to list disputes for invoice ${invoiceId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch invoice disputes');
    }
  }

//exists
  static async resolveDisputeOnChain(disputeId: number, resolution: string): Promise<{ tx_hash: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/${disputeId}/resolve`, { resolution }, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to resolve dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to resolve dispute on-chain');
    }
  }

//exists
  static async cancelDisputeOnChain(disputeId: number): Promise<{ tx_hash: string }> {
    try {
      // const response = await axios.post(`${BASE_URL}/${disputeId}/cancel`, {}, this.getAuthHeaders());
      const response = await axios.post(`${API_BASE_URL}/disputes/${disputeId}/cancel`, {}, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to cancel dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to cancel dispute on-chain');
    }
  }

//exists
  static async getDisputeOnChain(disputeId: string): Promise<any> {
    try {
      // const response = await axios.get(`${BASE_URL}/${disputeId}/onchain`, this.getAuthHeaders());
      const response = await axios.get(`${API_BASE_URL}/disputes/${disputeId}/onchain`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[DisputeService] Failed to fetch on-chain data for dispute ${disputeId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch on-chain dispute data');
    }
  }

//decide whether should be here or not
  static async listAllDisputes(): Promise<DisputeOut[]> {
    try {
      // const response = await axios.get(`${BASE_URL}/onchain/details-data`, this.getAuthHeaders());
      const response = await axios.get(`${API_BASE_URL}/disputes/onchain/details-data`, this.getAuthHeaders());
      return response.data.disputes;
    } catch (error: any) {
      console.error('[DisputeService] Failed to list all disputes:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch all disputes');
    }
  }

//decide whether should be here or not
  static async getMyDisputes(): Promise<DisputeOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/me`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[DisputeService] Failed to fetch my disputes:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch my disputes');
    }
  }



// 1. Reopen Dispute (On-Chain)
static async reopenDisputeOnChain(disputeId: number): Promise<{ tx_hash: string }> {
  try {
    // const response = await axios.post(`${BASE_URL}/${disputeId}/reopen`, {}, this.getAuthHeaders());
    const response = await axios.post(`${API_BASE_URL}/disputes/${disputeId}/reopen`, {}, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error(`[DisputeService] Failed to reopen dispute ${disputeId}:`, error);
    throw new Error(error?.response?.data?.detail || 'Failed to reopen dispute on-chain');
  }
}

// 2. Add Resolver
static async addResolver(address: string): Promise<{ status: string }> {
  try {
    const response = await axios.post(`${BASE_URL}/add-resolver`, address, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error(`[DisputeService] Failed to add resolver:`, error);
    throw new Error(error?.response?.data?.detail || 'Failed to add resolver');
  }
}

// 3. Remove Resolver
static async removeResolver(address: string): Promise<{ status: string }> {
  try {
    const response = await axios.post(`${BASE_URL}/remove-resolver`, address, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error(`[DisputeService] Failed to remove resolver:`, error);
    throw new Error(error?.response?.data?.detail || 'Failed to remove resolver');
  }
}

// 4. Set Expiry Duration
static async setExpiryDuration(durationInSeconds: number): Promise<{ status: string }> {
  try {
    const response = await axios.post(`${BASE_URL}/set-expiry`, durationInSeconds, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error(`[DisputeService] Failed to set expiry duration:`, error);
    throw new Error(error?.response?.data?.detail || 'Failed to set expiry duration');
  }
}

// 5. Transfer Ownership
static async transferOwnership(newOwnerAddress: string): Promise<{ status: string }> {
  try {
    const response = await axios.post(`${BASE_URL}/transfer-ownership`, newOwnerAddress, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error(`[DisputeService] Failed to transfer ownership:`, error);
    throw new Error(error?.response?.data?.detail || 'Failed to transfer ownership');
  }
}

// 6. Get All Disputes (On-Chain)
static async getAllDisputesOnChain(): Promise<any> {
  try {
    const response = await axios.get(`${BASE_URL}/all/onchain`, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error('[DisputeService] Failed to fetch all disputes on-chain:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to fetch on-chain disputes');
  }
}

// 7. Check If Resolver
static async isResolver(address: string): Promise<{ is_resolver: boolean }> {
  try {
    const response = await axios.get(`${BASE_URL}/is-resolver/${address}`, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error(`[DisputeService] Failed to check resolver status for ${address}:`, error);
    throw new Error(error?.response?.data?.detail || 'Failed to check resolver status');
  }
}

// 8. Get Dispute Counter
static async getDisputeCounter(): Promise<{ counter: number }> {
  try {
    const response = await axios.get(`${BASE_URL}/counter`, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error('[DisputeService] Failed to fetch dispute counter:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to fetch dispute counter');
  }
}

// 9. Get Expiry Duration
static async getExpiryDuration(): Promise<{ expiry_duration: number }> {
  try {
    const response = await axios.get(`${BASE_URL}/expiry`, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error('[DisputeService] Failed to fetch expiry duration:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to fetch expiry duration');
  }
}

// 10. Get Contract Owner
static async getContractOwner(): Promise<{ owner: string }> {
  try {
    const response = await axios.get(`${BASE_URL}/owner`, this.getAuthHeaders());
    return response.data;
  } catch (error: any) {
    console.error('[DisputeService] Failed to fetch contract owner:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to fetch contract owner');
  }
}

}



// name :- reopen dispute onchain 
// url :- /disputes/{dispute_id}/reopen

// dispute_id *
// integer
// (path)
// dispute_id



// name :- add resolver 
// url :- /disputes/add-resolver

// Request body

// application/json
// Edit Value
// Schema
// "string"



// name :- remove resolver 
// url :- /disputes/remove-resolver

// Request body

// application/json
// Example Value
// Schema
// "string"




// name :- set expiry duration 
// url :- /disputes/set-expiry

// Request body

// application/json
// Example Value
// Schema
// 0


// name :- transfer ownership 
// url :- /disputes/transfer-ownership

// Request body

// application/json
// Example Value
// Schema
// "string"


// name :- get all disputes onchain 
// url :- /disputes/all/onchain

// Code	Description	Links
// 200	
// Successful Response

// Media type

// application/json
// Controls Accept header.
// Example Value
// Schema
// "string"


// name :- is resolver 
// url :- /disputes/is-resolver/{address}

// Name	Description
// address *
// string
// (path)
// address


// name :- get dispute counter 
// url:- /disputes/counter

// Parameters
// Try it out
// No parameters

// Responses
// Code	Description	Links
// 200	
// Successful Response

// Media type

// application/json
// Controls Accept header.
// Example Value
// Schema
// "string"



// name :- get dispute expiry duration 
// url :- /disputes/expiry

// Parameters
// Try it out
// No parameters

// Responses
// Code	Description	Links
// 200	
// Successful Response

// Media type

// application/json
// Controls Accept header.
// Example Value
// Schema
// "string"



// name :- get contract owner 
// url :- /disputes/owner

// Parameters
// Try it out
// No parameters

// Responses
// Code	Description	Links
// 200	
// Successful Response

// Media type

// application/json
// Controls Accept header.
// Example Value
// Schema
// "string"

