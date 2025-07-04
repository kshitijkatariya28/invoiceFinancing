export interface RepaymentCreate {
  invoice_id: string;
  payer_id: string;
  amount: number;
  currency: string;
  paid_at: string; // ISO date string
  method?: string;
  reference_note?: string;
}

export interface RepaymentUpdate {
  amount?: number;
  paid_at?: string;
  method?: string;
  reference_note?: string;
}

export interface RepaymentOut {
  id: string;
  invoice_id: string;
  payer_id: string;
  amount: number;
  currency: string;
  paid_at: string;
  method?: string;
  reference_note?: string;
  created_at: string;
  updated_at: string;
}
