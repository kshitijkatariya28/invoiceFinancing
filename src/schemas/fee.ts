export interface PlatformFeeCreate {
  role: string;
  scope: string;
  fee_percentage: number;
  min_fee_amount?: number;
  max_fee_amount?: number;
  is_active?: boolean;
}

export interface PlatformFeeUpdate {
  fee_percentage?: number;
  min_fee_amount?: number;
  max_fee_amount?: number;
  is_active?: boolean;
  flat_fee: string;
}

export interface PlatformFeeOut {
  id: string;
  role: string;
  scope: string;
  fee_percentage: number;
  min_fee_amount?: number;
  max_fee_amount?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  fee_type: string;
  flat_fee: string;
  currency: string;

}

export interface FeeConfig {
  transaction_fee: number;
  withdrawal_fee: number;
  late_payment_fee: number;
  financing_spread: number;
}