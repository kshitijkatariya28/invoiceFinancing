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
}
