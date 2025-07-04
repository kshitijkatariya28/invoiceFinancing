// src/schemas/conversion.ts

export interface ConversionCreate {
  user_id: string;
  source_currency: string;
  target_currency: string;
  amount: number;
  reference_note?: string;
}

export interface ConversionUpdate {
  status?: 'pending' | 'processed' | 'failed';
  reference_note?: string;
}

export interface ConversionOut {
  id: string;
  user_id: string;
  source_currency: string;
  target_currency: string;
  amount: number;
  status: 'pending' | 'processed' | 'failed';
  reference_note?: string;
  created_at: string;
  updated_at: string;
}
