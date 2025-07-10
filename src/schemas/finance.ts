export interface FinanceBidCreate {
  invoice_id: string;
  financier_id: string;
  bid_amount: number;
  interest_rate: number;
  tenor_days: number;
  comments?: string;
}

export interface FinanceBidUpdate {
  bid_amount?: number;
  interest_rate?: number;
  tenor_days?: number;
  status?: 'pending' | 'accepted' | 'rejected' | 'expired';
  comments?: string;
}

export interface FinanceBidOut {
  id: string;
  invoice_id: string;
  financier_id: string;
  // bid_amount: number;
  amount_offered: number;
  interest_rate: number;
  tenor_days: number;
  status: string;
  comments?: string;
  created_at: string;
  updated_at: string;
}

export interface TokenizedInvoicePoolCreate {
  invoice_id: string;
  listed_by: string;
  total_tokens: number;
  token_price: number;
  expiry_date: string;
  metadata_url?: string;
}

export interface TokenizedInvoicePoolUpdate {
  token_price?: number;
  expiry_date?: string;
  status?: 'listed' | 'filled' | 'expired';
  metadata_url?: string;
}

export interface TokenizedInvoicePoolOut {
  id: string;
  invoice_id: string;
  listed_by: string;
  total_tokens: number;
  // token_price: number;
  price: number;
  status: string;
  expiry_date: string;
  metadata_url?: string;
  created_at: string;
  updated_at: string;
}

export interface FinanceRequestOut {
  id: string;
  invoice_id: string;
  user_id: string;
  amount_requested: number;
  status: 'pending' | 'approved' | 'rejected' | string;
  created_at: string; // ISO format
}


// src/schemas/finance.ts
export interface FinanceRequestCreate {
  invoice_id: string;
  user_id: string;
  amount_requested: number;
}
