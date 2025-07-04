import { useState, useEffect, useCallback } from 'react';
import { BankAccountCreate, BankAccountOut } from '@/schemas/bank';
import { BankService } from '@/services/bank.service';

export const useBank = () => {
  const [bankAccounts, setBankAccounts] = useState<BankAccountOut[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch bank accounts
  const fetchBankAccounts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const accounts = await BankService.getUserBankAccounts();
      setBankAccounts(accounts);
    } catch (err: any) {
      console.error('[useBank] Failed to fetch bank accounts:', err);
      setError(err?.message || 'Unable to fetch bank accounts');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new bank account
  const createBankAccount = useCallback(
    async (payload: BankAccountCreate): Promise<BankAccountOut | null> => {
      setLoading(true);
      setError(null);
      try {
        const newAccount = await BankService.addBankAccount(payload);
        setBankAccounts(prev => [...prev, newAccount]);
        return newAccount;
      } catch (err: any) {
        console.error('[useBank] Failed to create bank account:', err);
        setError(err?.message || 'Failed to create bank account');
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchBankAccounts();
  }, [fetchBankAccounts]);

  return {
    bankAccounts,
    loading,
    error,
    refresh: fetchBankAccounts,
    createBankAccount,
  };
};

