// src/schemas/erp.ts

export interface ERPInvoiceLinkCreate {
  erp_invoice_id: string;
  erp_system: string;
  sync_status: 'pending' | 'synced' | 'error';
  last_synced_at: string;
  sync_error?: string;
  remarks?: string;
  source_filename?: string;
  amount: number;
  currency: string;
}

export interface ERPInvoiceLinkUpdate {
  sync_status?: 'pending' | 'synced' | 'error';
  last_synced_at?: string;
  sync_error?: string;
  remarks?: string;
  source_filename?: string;
  amount?: number;
  currency?: string;
}

export interface ERPInvoiceLinkOut {
  id: string;
  erp_invoice_id: string;
  erp_system: string;
  sync_status: 'pending' | 'synced' | 'error';
  last_synced_at: string;
  sync_error?: string;
  remarks?: string;
  source_filename?: string;
  amount: number;
  currency: string;
  created_at: string;
  updated_at: string;
}

// File: src/schemas/erp.ts

export interface ErpIntegrationOut {
  id: string;
  company_name: string;
  erp_system: string;
  status: 'active' | 'inactive' | string;
  created_at: string; // ISO timestamp
  last_synced_at?: string | null; // ISO timestamp or null
}

