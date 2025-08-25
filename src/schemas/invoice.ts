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
}
