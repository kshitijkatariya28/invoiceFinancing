import { useState, useCallback } from 'react';
import {
  GovernanceProposalCreate,
  GovernanceProposalRead,
  GovernanceVoteRead,
  // ProposalOut,
  // VoteCast,
  // VoteResult,
} from '@/schemas/governance';
import { GovernanceService } from '@/services/governance.service';

export const useGovernance = () => {
  const [proposals, setProposals] = useState<GovernanceProposalRead[] | null>(null);
  const [selectedProposal, setSelectedProposal] = useState<GovernanceProposalRead | null>(null);
  const [votes, setVotes] = useState<GovernanceVoteRead[]>([]);
  // const [proposals, setProposals] = useState<ProposalOut[]>([]);
  // const [selectedProposal, setSelectedProposal] = useState<ProposalOut | null>(null);
  // const [votes, setVotes] = useState<VoteResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all proposals
  const fetchProposals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await GovernanceService.listProposals();
      setProposals(data);
    } catch (err: any) {
      console.error('[useGovernance] Failed to fetch proposals:', err);
      setError(err?.message || 'Failed to load proposals');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch a single proposal by ID
  const fetchProposalById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await GovernanceService.getProposal(id);
      setSelectedProposal(data);
    } catch (err: any) {
      console.error(`[useGovernance] Failed to fetch proposal ${id}:`, err);
      setError(err?.message || 'Failed to load proposal');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new proposal
  // const createProposal = useCallback(async (payload: GovernanceProposalCreate): Promise<ProposalOut | null> => {
  const createProposal = useCallback(async (payload: GovernanceProposalCreate): Promise<any | null> => {
    setLoading(true);
    setError(null);
    try {
      const created = await GovernanceService.createProposal(payload);
      setProposals((prev) => [...prev as [], created]);
      return created;
    } catch (err: any) {
      console.error('[useGovernance] Failed to create proposal:', err);
      setError(err?.message || 'Failed to create proposal');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Cast a vote on a proposal
  // const castVote = useCallback(async (proposalId: string, payload: VoteCast): Promise<VoteResult | null> => {
  const castVote = useCallback(async (proposalId: string, payload: any): Promise<any | null> => {
    setLoading(true);
    setError(null);
    try {
      const voteResult = await GovernanceService.castVote(payload);
      setVotes((prev) => [...prev, voteResult]);
      return voteResult;
    } catch (err: any) {
      console.error(`[useGovernance] Failed to cast vote on ${proposalId}:`, err);
      setError(err?.message || 'Failed to cast vote');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get votes for a proposal
  const fetchVotes = useCallback(async (proposalId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await GovernanceService.getVotes(proposalId);
      setVotes(data);
    } catch (err: any) {
      console.error(`[useGovernance] Failed to fetch votes for ${proposalId}:`, err);
      setError(err?.message || 'Failed to fetch votes');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    proposals,
    selectedProposal,
    votes,
    loading,
    error,
    fetchProposals,
    fetchProposalById,
    createProposal,
    castVote,
    fetchVotes,
  };
};

