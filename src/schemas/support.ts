// export interface SupportTicketCreate {
//   user_id: string;
//   category: 'kyc_issue' | 'dispute' | 'technical' | 'other';
//   subject: string;
//   description: string;
// }

// export interface SupportTicketUpdate {
//   status?: 'open' | 'in_progress' | 'resolved' | 'closed';
//   resolution_notes?: string;
//   assigned_to?: string;
// }

// export interface SupportTicketOut {
//   id: string;
//   user_id: string;
//   subject: string;
//   category: string;
//   description: string;
//   status: string;
//   resolution_notes?: string;
//   assigned_to?: string;
//   created_at: string;
//   updated_at: string;
// }

export interface SupportTicketCreate {
  category: string;
  description: string;
  priority?: 'Low' | 'Medium' | 'High';
  assigned_to?: string;
}

export interface SupportTicketUpdate {
  description?: string;
  priority?: 'Low' | 'Medium' | 'High';
  status?: 'Open' | 'Pending' | 'Closed';
  resolution_notes?: string;
  assigned_to?:string;
}

export interface SupportTicketOut {
  id: string;
  category: string;
  description: string;
  priority: string;
  assigned_to?: string;
  status: string;
  resolution_notes?: string;
  user_id: string;
  created_at: string;
  updated_at?: string;
  resolved_at?: string;
  subject?:string;
}

