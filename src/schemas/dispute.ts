// src/schemas/dispute.ts

export interface DisputeCreate {
  user_id: string;
  invoice_id: string;
  reason: string;
  description?: string;
  raised_by?:string;
  against_party?:string;
}

export interface DisputeUpdate {
  status?: 'Pending' | 'Resolved' | 'Rejected';
  resolution_note?: string;
  reason?: string;
  description?: string;
  resolved_by?:string;
  
}

export interface DisputeOut {
  id: string;
  user_id: string;
  invoice_id: string;
  reason: string;
  description?: string;
  status: 'Pending' | 'Resolved' | 'Rejected';
  resolution_note?: string;
  created_at: string;
  updated_at: string;
  timestamp:number;
  dispute_id:number;
  resolved_by?:string;
  against_party:string;
  raised_by:string;
}



export interface DisputeCounterEvidenceFile {
  file_path: string;
}

export interface DisputeAwaitingDecisionFile {
  dispute_id: string;
  raised_by_evidence_url: string;                 
  counter_evidence_urls: DisputeCounterEvidenceFile[]; 
  ai_score: number;
  predicted_winner_id: string;
  explainability_report: string;
  flagged_for_human: boolean;
  ai_recommendation: string;
}


export interface DisputeDecision {
  final_decision: string;
  admin_comments?: string | null;
}

export interface AllDisputesForAUser{

   user_id: string;
  username: string;
  disputes_against: number;
  disputes_raised: number;
  recent_disputes: DisputeOut[];

}

export interface AvailableAgainstParty{

  available_against_parties: [

    {username: string}

  ]

}