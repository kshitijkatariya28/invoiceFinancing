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
