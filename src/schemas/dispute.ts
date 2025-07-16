// src/schemas/dispute.ts

export interface DisputeCreate {
  user_id: string;
  invoice_id: string;
  reason: string;
  description?: string;
}

export interface DisputeUpdate {
  status?: 'open' | 'resolved' | 'escalated';
  resolution_note?: string;
  reason?: string;
  description?: string;
  
}

export interface DisputeOut {
  id: string;
  user_id: string;
  invoice_id: string;
  reason: string;
  description?: string;
  status: 'open' | 'resolved' | 'escalated';
  resolution_note?: string;
  created_at: string;
  updated_at: string;
}
