// export interface TokenCreate {
//   name: string;
//   symbol: string;
//   chain_id: number;
//   address: string;
//   decimals: number;
//   is_native: boolean;
// }

// export interface TokenUpdate {
//   name?: string;
//   symbol?: string;
//   address?: string;
//   decimals?: number;
//   is_active?: boolean;
//   chain_id?: number;
//   is_native?: boolean;
// }

// export interface TokenRead {
//   id: string;
//   name: string;
//   symbol: string;
//   chain_id: string;
//   address: string;
//   decimals: number;
//   is_native: boolean;
//   is_active: boolean;
//   created_at: string;
//   updated_at: string;
// }

export interface TokenCreate {
  name: string;
  symbol: string;
  chain_id: string; // changed from number to string
  contract_address: string; // renamed from address
  decimals: number;
  is_native: boolean;
  is_active?: boolean;
  is_whitelisted?: boolean;
  type?: string;
}


export interface TokenUpdate {
  name?: string;
  symbol?: string;
  contract_address?: string;
  decimals?: number;
  chain_id?: string;
  is_native?: boolean;
  is_active?: boolean;
  is_whitelisted?: boolean;
  type?: string;
}



export interface TokenRead {
  id: string;
  name: string;
  symbol: string;
  chain_id: string;
  contract_address: string;
  decimals: number;
  is_native: boolean;
  is_active: boolean;
  is_whitelisted: boolean;
  type: string;
  created_at: string;
  updated_at: string;
}
