// src/services/governance.service.ts

import axios from 'axios';
import {
  GovernanceProposalCreate,
  GovernanceProposalRead,
  GovernanceVoteCreate,
  GovernanceVoteRead,
} from '@/schemas/governance';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';

const BASE_URL = `${API_BASE_URL}/api/v1/governance`;

export class GovernanceService {

  static async createProposal(
    payload: GovernanceProposalCreate
  ): Promise<GovernanceProposalRead> {
    try {

      const token = getAccessToken();

      const response = await axios.post(`${BASE_URL}/proposal`, payload, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error('[GovernanceService] Failed to create proposal:', error);
      const message = error?.response?.data?.detail || 'Proposal creation failed';
      throw new Error(message);
    }
  }

  static async listProposals(): Promise<GovernanceProposalRead[]> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/proposals`, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error('[GovernanceService] Failed to list proposals:', error);
      const message = error?.response?.data?.detail || 'Failed to fetch proposals';
      throw new Error(message);
    }
  }


  static async castVote(payload: GovernanceVoteCreate): Promise<GovernanceVoteRead> {
    try {

      const token = getAccessToken();

      const response = await axios.post(`${BASE_URL}/vote`, payload, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error('[GovernanceService] Failed to cast vote:', error);
      const message = error?.response?.data?.detail || 'Failed to cast vote';
      throw new Error(message);
    }
  }

  static async getProposal(id: string): Promise<GovernanceProposalRead> {
  try {
    const response = await axios.get(`${BASE_URL}/proposal/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`[GovernanceService] Failed to get proposal ${id}:`, error);
    throw new Error('Failed to fetch proposal');
  }
}

static async getVotes(proposalId: string): Promise<GovernanceVoteRead[]> {
  try {
    const response = await axios.get(`${BASE_URL}/votes/${proposalId}`);
    return response.data;
  } catch (error: any) {
    console.error(`[GovernanceService] Failed to get votes for ${proposalId}:`, error);
    throw new Error('Failed to fetch votes');
  }
}
}
