// src/schemas/bank.ts

// Represents a request to create a bank transaction
export interface BankTransactionCreate {
  user_id: string;                     // UUID of the user initiating the transaction
  amount: number;                      // Transaction amount (positive decimal)
  currency: string;                    // Currency code, e.g., "USD", "INR"
  bank_account_number: string;         // Account number where the money is deposited/withdrawn
  transaction_type: 'deposit' | 'withdrawal'; // Must be one of these
  reference_note?: string;             // Optional reference or description
}

// Represents a request to update a bank transaction
export interface BankTransactionUpdate {
  status?: 'pending' | 'completed' | 'failed';  // Updated transaction status
  reference_note?: string;                      // Optional updated note
  confirmed_at?: string;                        // Optional timestamp of confirmation
}

// Returned from backend for a bank transaction
export interface BankTransactionOut {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  bank_account_number: string;
  transaction_type: 'deposit' | 'withdrawal';
  status: 'pending' | 'completed' | 'failed';
  reference_note?: string;
  created_at: string;
  confirmed_at?: string;
}
// File: src/schemas/bank.ts

export interface BankOut {
  id: string;
  bank_name: string;
  account_number: string;
  ifsc_code: string;
  account_type: 'savings' | 'current' | string;
  status: 'active' | 'inactive' | string;
}

export interface BankAccountCreate {
  bank_name: string;
  account_number: string;
  ifsc_code: string;
  account_type: 'savings' | 'current' | string;
}

export interface BankAccountOut extends BankAccountCreate {
  id: string;
  status: 'active' | 'inactive' | string;
}
