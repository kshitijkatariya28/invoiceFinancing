// export interface RepaymentCreate {
//   invoice_id: string;
//   payer_id: string;
//   amount: number;
//   currency: string;
//   paid_at: string; // ISO date string
//   method?: string;
//   reference_note?: string;
// }

// export interface RepaymentUpdate {
//   amount?: number;
//   paid_at?: string;
//   method?: string;
//   reference_note?: string;
// }

// export interface RepaymentOut {
//   id: string;
//   invoice_id: string;
//   payer_id: string;
//   amount: number;
//   currency: string;
//   paid_at: string;
//   method?: string;
//   reference_note?: string;
//   created_at: string;
//   updated_at: string;
// }


export interface RepaymentCreate {
  invoice_id: string;
  payer_id?: string;
  amount: number;
  currency: string;
  timestamp: string; // ISO date string
  method?: string;
  reference_note?: string;
  tx_hash?: string;
  status?: string;
  confirmation_ts?: string;
  confirmed_by?: string;
  converted_amount?: string;
  converted_currency?: string;
  disbursed_to?: string;
  fee_deducted?: string;
  fx_conversion_rate?: string;
  net_amount?: string;
  payment_mode?: string;
  remarks?: string;
}

export interface RepaymentUpdate {
  amount?: number;
  paid_at?: string;
  method?: string;
  reference_note?: string;
  status?: string;
  remarks?: string;
  tx_hash?: string;
  confirmation_ts?: string;
  confirmed_by?: string;
}
export interface RepaymentOut {
  id: string;
  invoice_id: string;
  payer_id: string;
  amount: string;
  currency: string;
  timestamp: string;
  payment_mode: string;
  remarks: string;
  status: string;
  tx_hash: string;

  converted_amount?: string;
  converted_currency?: string;
  net_amount?: string;
  fee_deducted?: string;
  fx_conversion_rate?: string;
  disbursed_to?: string;
  confirmation_ts?: string;
  confirmed_by?: string;

  created_at?: string;
  updated_at?: string;
}
