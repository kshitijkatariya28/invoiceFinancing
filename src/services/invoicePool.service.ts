import axios from '@/utils/axios'; // uses axios instance with interceptors
import { v4 as uuidv4 } from 'uuid';

export interface AllocateFundsInput {
  invoice_id: string;
  borrower: string;
  amount: number;
  rate_per_second: number;
  duration: number;
}

export interface TxResponse {
  status: string;
  tx_hash: string;
}

export interface InvoiceInfo {
  borrower: string;
  amount: number;
  rate: number;
  dueDate: number;
  totalRepaid: number;
  totalRecovered: number;
  penaltyRate: number;
  penaltyAmount: number;
  isLiquidated: boolean;
}

export class InvoicePoolService {
  static async deposit(amount: number): Promise<TxResponse> {
    try {
      const res = await axios.post<TxResponse>('/invoice-pool/deposit', { amount });
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Deposit failed');
    }
  }

  static async allocateFunds(data: AllocateFundsInput): Promise<TxResponse> {
    try {
      const res = await axios.post<TxResponse>('/invoice-pool/allocate-funds', data);
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Allocation failed');
    }
  }

  static async repay(): Promise<TxResponse> {
    try {
      const res = await axios.post<TxResponse>('/invoice-pool/repay');
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Repayment failed');
    }
  }

  static async liquidate(invoiceId: string): Promise<TxResponse> {
    try {
      const res = await axios.post<TxResponse>(`/invoice-pool/liquidate`, { invoice_id: invoiceId });
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Liquidation failed');
    }
  }

  static async claimYield(): Promise<TxResponse> {
    try {
      const res = await axios.post<TxResponse>('/invoice-pool/claim-yield');
      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Claim yield failed');
    }
  }

  static async getPoolBalance(): Promise<number> {
    try {
      const res = await axios.get<{ pool_balance: number }>('/invoice-pool/get-pool-balance');
      return res.data.pool_balance;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Fetching pool balance failed');
    }
  }

  static async getOutstandingDebt(invoiceId: string): Promise<number> {
    try {
      const res = await axios.get<{ outstanding_debt: number }>(
        `/invoice-pool/get-outstanding-debt/${invoiceId}`
      );
      return res.data.outstanding_debt;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Fetching outstanding debt failed');
    }
  }

  static async getInvoiceInfo(invoiceId: string): Promise<InvoiceInfo> {
    try {
      const res = await axios.get<{ invoice_info: InvoiceInfo }>(
        `/invoice-pool/invoice-info/${invoiceId}`
      );
      return res.data.invoice_info;
    } catch (error: any) {
      throw new Error(error?.response?.data?.detail || 'Fetching invoice info failed');
    }
  }
}
