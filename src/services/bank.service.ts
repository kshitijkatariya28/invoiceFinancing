// src/services/bank.service.ts

import axios from 'axios';
import {
  BankTransactionCreate,
  BankTransactionUpdate,
  BankTransactionOut,
  BankOut,
  BankAccountCreate,
  BankAccountOut,
} from '@/schemas/bank';
import {
  FxFeeLedgerCreate,
  FxFeeLedgerUpdate,
  FxFeeLedgerOut,
} from '@/schemas/fx';

const BASE_URL = '/api/v1/bank';

export class BankService {
  // ---------------------------
  // Bank Transactions
  // ---------------------------

  static async createBankTransaction(
    payload: BankTransactionCreate
  ): Promise<BankTransactionOut> {
    try {
      const response = await axios.post(`${BASE_URL}/transactions`, payload);
      return response.data;
    } catch (error) {
      console.error('[BankService] Failed to create transaction:', error);
      throw new Error('Error creating transaction');
    }
  }

  static async getBankTransaction(txnId: string): Promise<BankTransactionOut> {
    try {
      const response = await axios.get(`${BASE_URL}/transactions/${txnId}`);
      return response.data;
    } catch (error) {
      console.error(`[BankService] Failed to get transaction ${txnId}:`, error);
      throw new Error('Error retrieving transaction');
    }
  }

  static async updateBankTransaction(
    txnId: string,
    payload: BankTransactionUpdate
  ): Promise<BankTransactionOut> {
    try {
      const response = await axios.put(`${BASE_URL}/transactions/${txnId}`, payload);
      return response.data;
    } catch (error) {
      console.error(`[BankService] Failed to update transaction ${txnId}:`, error);
      throw new Error('Error updating transaction');
    }
  }

  static async listUserTransactions(userId: string): Promise<BankTransactionOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/transactions/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error(`[BankService] Failed to list transactions for user ${userId}:`, error);
      throw new Error('Error listing user transactions');
    }
  }

  // ---------------------------
  // FX Fee Ledger
  // ---------------------------

  static async createFxFeeEntry(
    payload: FxFeeLedgerCreate
  ): Promise<FxFeeLedgerOut> {
    try {
      const response = await axios.post(`${BASE_URL}/fx-fee-ledger`, payload);
      return response.data;
    } catch (error) {
      console.error('[BankService] Failed to record FX fee entry:', error);
      throw new Error('Error recording FX fee');
    }
  }

  static async updateFxFeeEntry(
    ledgerId: string,
    payload: FxFeeLedgerUpdate
  ): Promise<FxFeeLedgerOut> {
    try {
      const response = await axios.put(`${BASE_URL}/fx-fee-ledger/${ledgerId}`, payload);
      return response.data;
    } catch (error) {
      console.error(`[BankService] Failed to update FX fee ledger ${ledgerId}:`, error);
      throw new Error('Error updating FX fee');
    }
  }

  static async listBanks(): Promise<BankOut[]> {
  try {
    const response = await axios.get(`${BASE_URL}/list`);
    return response.data;
  } catch (error) {
    console.error('[BankService] Failed to list banks:', error);
    throw new Error('Error fetching bank list');
  }
}

static async addBankAccount(payload: BankAccountCreate): Promise<BankAccountOut> {
  try {
    const response = await axios.post(`${BASE_URL}/account`, payload);
    return response.data;
  } catch (error) {
    console.error('[BankService] Failed to add bank account:', error);
    throw new Error('Error creating bank account');
  }
}


}
