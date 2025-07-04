'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { WalletOut } from '@/schemas/wallet';
import { WalletService } from '@/services/wallet.service';
import { useAuth } from '@/hooks/useAuth';

interface WalletContextType {
  wallets: WalletOut[];
  loading: boolean;
  error: string | null;
  refreshWallets: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const [wallets, setWallets] = useState<WalletOut[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchWallets = useCallback(async () => {
    if (!user?.id) return;

    setLoading(true);
    setError(null);
    try {
      const res = await WalletService.getUserWallets(user.id);
      setWallets(res);
    } catch (err: any) {
      setError(err.message || 'Failed to load wallets');
      setWallets([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchWallets();
  }, [fetchWallets]);

  return (
    <WalletContext.Provider
      value={{
        wallets,
        loading,
        error,
        refreshWallets: fetchWallets,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWalletContext = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWalletContext must be used within a WalletProvider');
  }
  return context;
};

