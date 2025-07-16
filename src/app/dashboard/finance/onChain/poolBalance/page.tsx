'use client';

import { useEffect, useState } from 'react';
import { FinanceService } from '@/services/finance.service';
import { Loader } from '@/components/ui/Loader';

export default function PoolBalancePage() {
  const [balance, setBalance] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    FinanceService.getPoolBalance()
      .then((res) => setBalance(res.pool_balance))
      .catch(() => setBalance(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8"><Loader /></div>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Current Pool Balance</h1>
      <p className="text-lg font-medium">Pool Balance: {balance ?? 'N/A'}</p>
    </div>
  );
}
