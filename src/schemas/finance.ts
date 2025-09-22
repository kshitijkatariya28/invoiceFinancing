// export interface FinanceBidCreate {
//   invoice_id: string;
//   // financier_id: string;
//   // bid_amount: number;
//   amount_offered: number;
//   interest_rate: number;
//   tenure: number;
//   // comments?: string;
//   notes?: string;
// }

// export interface FinanceBidUpdate {
//   bid_amount?: number;
//   interest_rate?: number;
//   tenor_days?: number;
//   status?: 'pending' | 'accepted' | 'rejected' | 'expired';
//   comments?: string;
//   amount_offered: number;
//   notes: string;
// }

// export interface FinanceBidOut {
//   id: string;
//   invoice_id: string;
//   financier_id: string;
//   // bid_amount: number;
//   amount_offered: number;
//   interest_rate: number;
//   tenure: number;
//   status: string;
//   comments?: string;
//   created_at: string;
//   updated_at: string;
//   submitted_at?: string;
// }
export interface FinanceBidCreate {
  invoice_id: string;
  amount_offered: number;
  interest_rate: number;
  tenure: number;
  notes?: string;
  numberOfFractions?: number;

  advance_pct: number;
  expected_return: number;
  collateral_type: string;
  disbursement_mode: string;
  // vault_wallet: string;
  status: string;
  bid_type: string;
  bid_expiry: string; // ISO date string (e.g., "2025-07-10T19:47:48.990Z")
}


export interface FinanceBidUpdate {
  amount_offered?: number;
  interest_rate?: number;
  tenure?: number;
  status?: 'Pending' | 'Accepted' | 'Rejected' | 'Expired';
  notes?: string;
  bid_type?: string;
  vault_wallet?: string;
  tx_hash?: string;
  disbursement_mode?: string;
  collateral_type?: string;
  collateral_id?: string | null;
  advance_pct?: string;
  expected_return?: string;
  bid_expiry?: string; // ISO format
}



export interface FinanceBidOut {
  id: string;
  invoice_id: string;
  financier_id: string;
  amount_offered: number;
  interest_rate: number;
  tenure: number;
  status: string;
  notes: string;
  bid_type: string;
  vault_wallet: string;
  tx_hash: string;
  disbursement_mode: string;
  collateral_type: string;
  collateral_id: string | null;
  advance_pct: string;
  expected_return: string;
  bid_expiry: string;
  accepted_at: string | null;
  rejected_at: string | null;
  submitted_at: string;
  created_at: string;
  updated_at: string;
  supplier_name?: string;
  buyer_name?: string;
  supplier_score?:{

    score: string;

  } 
  buyer_score?: {

    score :string
  
  };
  invoice_currency?: string;
}


// export interface TokenizedInvoicePoolCreate {
//   invoice_id: string;
//   listed_by: string;
//   total_tokens: number;
//   token_price: number;
//   expiry_date: string;
//   metadata_url?: string;
// }

export interface TokenizedInvoicePoolCreate {
  invoice_id: string;
  listed_by: string;
  token_id: string;
  price: number;
  currency: string;
  status: 'Listed' | 'Unlisted' | 'Closed' | string; // You can adjust the union type based on known statuses
}


export interface TokenizedInvoicePoolUpdate {
  price?: number;
  // expiry_date?: string;
  status?: 'listed' | 'filled' | 'expired';
  // metadata_url?: string;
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
  token_id: string;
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


// src/schemas/financeBid.ts

export interface InvoiceFinance {
  invoice_id: string;
  advance_pct: string;
  interest_rate: string;
  tenure: number;
  collateral_type: string;
  amount_offered: string;
  expected_return: string;
  disbursement_mode: string;
  vault_wallet: string;
  status: string;
  bid_type: 'Manual' | 'Auto';
  bid_expiry: string;
  notes: string;
  tx_hash: string;
  id: string;
  financier_id?: string;
  financier_name: string;
  submitted_at: string;
  accepted_at: string;
  rejected_at: string;
  invoice_currency?:string;
}


export interface FinanceBidBasic {
  id: string;
  amount: string;
  description: string;
  finance_id: string;
  financier_name: string;
  financier_id: string;
  invoice_currency: string;
}



export interface BidCreate {
  finance_id: string;
  amount: string;         // updated from number to string
  description: string;
  payment_method: string
}

export interface BidResponse {
  finance_id: string;
  amount: string;
  description: string;
  id: string;
  financier_id: string;
  order_id?:string;
}

export interface AcceptBid{

  finance_id: string;
  amount: string;
  financier_id: string;
  payment_method?: string;
  // financier_name: string;

}