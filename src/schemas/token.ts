export interface TokenCreate {
  name: string;
  symbol: string;
  chain_id: number;
  address: string;
  decimals: number;
  is_native: boolean;
}

export interface TokenUpdate {
  name?: string;
  symbol?: string;
  address?: string;
  decimals?: number;
  is_active?: boolean;
  chain_id?: number;
  is_native?: boolean;
}

export interface TokenRead {
  id: string;
  name: string;
  symbol: string;
  chain_id: string;
  address: string;
  decimals: number;
  is_native: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
