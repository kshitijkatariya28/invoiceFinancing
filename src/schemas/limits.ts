// File: src/schemas/limits.ts

export interface UserLimitRead {
  id: string;
  user_id: string;
  limit_type: 'withdrawal' | 'transaction' | 'credit'; // extend as needed
  limit_amount: number;
  created_at: string; // ISO timestamp
}

export interface UserLimitUpdate {
  limit_amount: number;
}
export interface UserLimitCreate {
  user_id: string;
  limit_type: 'withdrawal' | 'transaction' | 'credit';
  limit_amount: number;
}
