// src/schemas/conversion.ts

export type ConversionType = 'fiat_to_crypto' | 'crypto_to_fiat' | 'crypto_to_crypto' | 'fiat_to_fiat';
export type ConversionStatus = 'Pending' | 'Completed' | 'Failed';

export interface ConversionCreate {
  user_id: string;
  from_currency: string;
  to_currency: string;
  amount: string;
  conversion_type: ConversionType;
  conversion_rate?: string;
  fee_applied?: string;
  status?: ConversionStatus;
  tx_reference_id?: string;
  initiated_by?: string;
  notes?: string;
}

export interface ConversionUpdate {
  from_currency?: string;
  to_currency?: string;
  amount?: string;
  conversion_type?: ConversionType;
  conversion_rate?: string;
  fee_applied?: string;
  status?: ConversionStatus;
  tx_reference_id?: string;
  initiated_by?: string;
  notes?: string;
}

export interface ConversionOut {
  id: string;
  user_id: string;
  from_currency: string;
  to_currency: string;
  amount: string;
  conversion_type: ConversionType;
  conversion_rate: string;
  fee_applied: string;
  status: ConversionStatus;
  tx_reference_id: string;
  initiated_by: string;
  notes: string;
  created_at: string;
  completed_at: string;
}
