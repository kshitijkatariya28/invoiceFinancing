export interface WalletCreate {
  user_id: string;
  token_id: string;
  initial_balance?: string;
}

export interface WalletUpdate {
  available_balance?: string;
  locked_balance?: string;
}

export interface WalletOut {
  id: string;
  user_id: string;
  token_id: string;
  available_balance: string;
  locked_balance: string;
  created_at: string;
  updated_at: string;
}

export interface WalletInitRequest {
  user_id: string;
}

export interface WalletTransferRequest {
  from_user_id: string;
  to_user_id: string;
  token_id: string;
  amount: string;
  remarks?: string;
}



export interface WalletBalance {
  token_id: string;
  available_balance: string;
  locked_balance: string;
}
