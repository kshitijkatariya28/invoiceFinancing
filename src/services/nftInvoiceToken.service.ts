import axios from '@/utils/axios';

export interface MintTokenPayload {
  to: string;
  invoice_id: string;
  name: string;
  description: string;
  amount: number;
  due_date: number;
}

export interface WhitelistPayload {
  address: string;
}

export interface BurnPayload {
  token_id: number;
}

export interface TxResponse {
  status: string;
  tx_hash: string;
}

export interface MintResponse {
  status: string;
  token_id: number;
}

export interface OwnerResponse {
  token_id: number;
  owner: string;
}

export interface InvoiceIdResponse {
  token_id: number;
  invoice_id: string;
}

export interface BalanceResponse {
  address: string;
  balance: number;
}

export interface WhitelistStatusResponse {
  address: string;
  is_whitelisted: boolean;
}

export interface TokenURIResponse {
  token_id: number;
  token_uri: string;
}

export class NFTInvoiceTokenService {
  static async mint(data: MintTokenPayload): Promise<MintResponse> {
    try {
      const res = await axios.post<MintResponse>('/nft-token/mint', data);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Minting NFT token failed');
    }
  }

  static async burn(data: BurnPayload): Promise<TxResponse> {
    try {
      const res = await axios.post<TxResponse>('/nft-token/burn', data);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Burning token failed');
    }
  }

  static async getOwner(tokenId: number): Promise<OwnerResponse> {
    try {
      const res = await axios.get<OwnerResponse>(`/nft-token/owner/${tokenId}`);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Fetching owner failed');
    }
  }

  static async getInvoiceId(tokenId: number): Promise<InvoiceIdResponse> {
    try {
      const res = await axios.get<InvoiceIdResponse>(`/nft-token/invoice-id/${tokenId}`);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Fetching invoice ID failed');
    }
  }

  static async getBalance(address: string): Promise<BalanceResponse> {
    try {
      const res = await axios.get<BalanceResponse>(`/nft-token/balance/${address}`);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Fetching balance failed');
    }
  }

  static async addToWhitelist(data: WhitelistPayload): Promise<TxResponse> {
    try {
      const res = await axios.post<TxResponse>('/nft-token/add-to-whitelist', data);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Adding to whitelist failed');
    }
  }

  static async removeFromWhitelist(data: WhitelistPayload): Promise<TxResponse> {
    try {
      const res = await axios.post<TxResponse>('/nft-token/remove-from-whitelist', data);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Removing from whitelist failed');
    }
  }

  static async isWhitelisted(address: string): Promise<WhitelistStatusResponse> {
    try {
      const res = await axios.get<WhitelistStatusResponse>(`/nft-token/is-whitelisted/${address}`);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Whitelist check failed');
    }
  }

  static async getTokenURI(tokenId: number): Promise<TokenURIResponse> {
    try {
      const res = await axios.get<TokenURIResponse>(`/nft-token/token-uri/${tokenId}`);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Fetching token URI failed');
    }
  }
}
