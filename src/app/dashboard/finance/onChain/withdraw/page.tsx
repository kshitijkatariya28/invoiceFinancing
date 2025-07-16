'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FinanceService } from '@/services/finance.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { ethers } from 'ethers';

export default function WithdrawFromPoolPage() {
  const [amountWei, setAmountWei] = useState('');
  const router = useRouter();

  const handleSubmit = async () => {
    try {
      const amount = parseFloat(amountWei);
      if (isNaN(amount) || amount <= 0) {
        toast.error('Enter a valid amount');
        return;
      }

      const response = await FinanceService.withdrawFromPool(Number(ethers.formatUnits(amount, 18)));
      toast.success(`Withdrawn: Tx Hash: ${response.tx_hash}`);
      router.push('/dashboard/finance');
    } catch (error: any) {
      toast.error(error?.message || 'Withdraw failed');
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Withdraw from Pool</h1>
      <label>Amount</label>
      <Input
        value={amountWei}
        onChange={(e) => setAmountWei(e.target.value)}
        placeholder="Enter amount in wei"
      />
      <Button onClick={handleSubmit} className="mt-4">Withdraw</Button>
    </div>
  );
}
