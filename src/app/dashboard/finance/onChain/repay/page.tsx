'use client';

import { useState } from 'react';
import { FinanceService } from '@/services/finance.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { ethers } from 'ethers';

export default function RepayFundsPage() {
  const [invoiceId, setInvoiceId] = useState('');
  const [amountWei, setAmountWei] = useState('');

  const handleSubmit = async () => {
    try {
      const amount = parseFloat(amountWei);
      if (!invoiceId || isNaN(amount)) {
        toast.error('Enter valid invoice ID and amount');
        return;
      }

      const response = await FinanceService.repayFunds(invoiceId, +ethers.formatUnits(amount, 18));
      toast.success(`Repayment submitted: ${response.tx_hash}`);
    } catch (error: any) {
      toast.error(error?.message || 'Repayment failed');
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Repay Funds</h1>
      <label>Invoice ID</label>
      <Input value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} />
      <label>Amount in Wei</label>
      <Input value={amountWei} onChange={(e) => setAmountWei(e.target.value)} />
      <Button className="mt-4" onClick={handleSubmit}>Repay</Button>
    </div>
  );
}
