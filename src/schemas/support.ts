export interface SupportTicketCreate {
  user_id: string;
  category: 'kyc_issue' | 'dispute' | 'technical' | 'other';
  subject: string;
  description: string;
}

export interface SupportTicketUpdate {
  status?: 'open' | 'in_progress' | 'resolved' | 'closed';
  resolution_notes?: string;
  assigned_to?: string;
}

export interface SupportTicketOut {
  id: string;
  user_id: string;
  subject: string;
  category: string;
  description: string;
  status: string;
  resolution_notes?: string;
  assigned_to?: string;
  created_at: string;
  updated_at: string;
}
