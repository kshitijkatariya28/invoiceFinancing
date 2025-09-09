// export interface InvoiceCreate {
//   supplier_id: string;
//   buyer_id: string;
//   amount: number;
//   currency: string;
//   issue_date: string;
//   due_date: string;
//   description?: string;
// }

export interface InvoiceCreate {
  buyer_id?: string;
  buyer_name: string;
  // financier_id: string;
  amount: number;
  currency: string;
  issue_date: string;
  due_date: string;
  invoice_number: string;
  description?: string;
  payment_terms: string;
  file: FormData;
  // delivery_proof_link: string;
  // ipfs_hash: string;
  // finance_requested: boolean;
}

 

// export interface InvoiceUpdate {
//   amount?: number;
//   due_date?: string;
//   description?: string;
//   status?: string;
// }

export interface InvoiceUpdate {
  amount?: number;
  due_date?: string;
  description?: string;
  status?: string;
  payment_terms?: string;
  delivery_proof_link?: string;
  invoice_number?: string;
}



export interface InvoiceOut {
  id: string;
  supplier_id?: string;
  buyer_id?: string;
  supplier_name: string;
  buyer_name: string;
  // financer_id: string;
  financier_id: string;
  amount: number;
  currency: string;
  due_date: string;
  status: string;
  description?: string;
  created_at: string;
  updated_at: string;
  issue_date: Date;
  invoice_number: string;
  delivery_proof_link: string;
  payment_terms: string;
  tx_hash: string;
  dispute_status?: number;
  dispute_id?: string;
  remaining_fractions?: number;
  finance_requested: boolean;
  finance_status: string;
  total_fractions?:string;
  finance_fractions?: number;
  paid_amounts: [string];
}


export interface FinancedInvoiceOfUser{

  id: string;
  supplier_name: string;
  token_id: string;
  repaid_at: string; 
  finance_status: string;
  financed_at: string; 
  amount_to_pay: number;
  created_at: string; 
  updated_at: string; 
}

export interface InvoicesFinancedByFinancier{

  invoice_id: string;
  finance_id: string;
  invoice_amount: string;
  supplier_id: string;
  supplier_name: string;
  status: string;
  accepted_at: string; // ISO 8601 date string
}


interface BuyerPendingInvoicesInterface{

  id: string;
  supplier_name: string;
  token_id: string;
  repaid_at: string; 
  finance_status: string;
  financed_at: string; 
  amount_to_pay: number;
  created_at: string; 
  updated_at: string; 
}

export interface BuyerPendingInvoices{

  invoices: BuyerPendingInvoicesInterface[];
  total_outstanding: number;

}

export interface CreatedPaymentDetails {
  order_id: string;
  payment_id: string;
  amount: number;
  currency: string;
  key_id: string;
  invoice_id: string; // UUID
  payment_status: string;
  created_at: string; // ISO 8601 date string
  payment_url: string;
  qr_code: string;
}


