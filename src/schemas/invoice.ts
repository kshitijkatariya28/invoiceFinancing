export interface InvoiceCreate {
  supplier_id: string;
  buyer_id: string;
  amount: number;
  currency: string;
  issue_date: string;
  due_date: string;
  description?: string;
}

 

export interface InvoiceUpdate {
  amount?: number;
  due_date?: string;
  description?: string;
  status?: string;
}

export interface InvoiceOut {
  id: string;
  supplier_id: string;
  buyer_id: string;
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
}
