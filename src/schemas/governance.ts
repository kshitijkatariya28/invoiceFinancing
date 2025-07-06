// src/schemas/governance.ts

export interface GovernanceProposalCreate {
  title: string;
  description: string;
  creator_id: string;
  deadline: string; // ISO8601 format
}

export interface GovernanceProposalRead {
  id: string;
  title: string;
  description: string;
  creator_id: string;
  deadline: string;
  created_at: string;
  updated_at: string;
}

export interface GovernanceVoteCreate {
  proposal_id: string;
  voter_id: string;
  vote: 'yes' | 'no' | 'abstain';
}

export interface GovernanceVoteRead {
  id: string;
  proposal_id: string;
  voter_id: string;
  vote: 'yes' | 'no' | 'abstain';
  created_at: string;
}

// Proposal creation request
export interface ProposalCreate {
  title: string;
  description: string;
  creator_id: string;
  deadline: string; // ISO8601 format
}

// Returned proposal from backend
export interface ProposalOut {
  id: string;
  title: string;
  description: string;
  creator_id: string;
  deadline: string;
  created_at: string;
  updated_at: string;
}

// Vote creation request
export interface VoteCast {
  proposal_id: string;
  voter_id: string;
  vote: 'yes' | 'no' | 'abstain';
}

// Returned vote result from backend
export interface VoteResult {
  id: string;
  proposal_id: string;
  voter_id: string;
  vote: 'yes' | 'no' | 'abstain';
  created_at: string;
}
