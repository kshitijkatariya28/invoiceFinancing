'use client';
import { useEffect, useState } from 'react';
import { NFTInvoiceTokenService, BalanceResponse } from '@/services/nftInvoiceToken.service';
import { Loader } from '@/components/ui/Loader';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import { useAuthContext } from '@/context/AuthContext';

export default function NFTTokenListPage() {

    const {user} = useAuthContext();

  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState<BalanceResponse | null>(null);

  const fetchBalance = async (address: string) => {
    setLoading(true);
    try {
      const res = await NFTInvoiceTokenService.getBalance(address);
      setBalance(res);
    } catch (e: any) {
      toast.error(e.message || 'Failed to fetch balance');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    fetchBalance(user?.wallet_address as string);

  }, [])

if(loading) return <Loader/>

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">NFT Token Dashboard</h1>
        <Link href="/dashboard/nftInvoiceToken/mintToken">
          <Button>Create/Mint Token</Button>
        </Link>

      <div className="space-y-4 mb-6 mt-20">
      
        <div>
          <label>Your Token Balance</label>
        {balance && (
          <p>Balance of {balance.address}: <strong>{balance.balance ?? 0}</strong></p>
        )}
      </div>
        </div>

    </div>
  );
}
