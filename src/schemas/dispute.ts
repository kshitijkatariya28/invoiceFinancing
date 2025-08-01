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
