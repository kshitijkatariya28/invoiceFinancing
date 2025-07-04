import { useEffect, useState, useCallback } from 'react';
import { WalletBalance } from '@/schemas/wallet'; // Ensure correct schema path
import { WalletService } from '@/services/wallet.service';

export const useWallets = () => {
  const [wallets, setWallets] = useState<WalletBalance[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch wallet balances
  const fetchWallets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await WalletService.getAllBalances();
      setWallets(data);
    } catch (err: any) {
      console.error('[useWallets] Failed to fetch wallet balances:', err);
      setError(err?.message || 'Failed to fetch wallet balances');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWallets();
  }, [fetchWallets]);

  return {
    wallets,
    loading,
    error,
    refresh: fetchWallets,
  };
};
