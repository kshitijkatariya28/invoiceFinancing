'use client';

import { useState } from 'react';
import { FinanceService } from '@/services/finance.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function AllocateFundsPage() {
  const [invoiceId, setInvoiceId] = useState('');
  const [borrower, setBorrower] = useState('');
  const [amountWei, setAmountWei] = useState('');

  const handleSubmit = async () => {
    try {
      const amount = parseFloat(amountWei);
      if (!invoiceId || !borrower || isNaN(amount)) {
        toast.error('Please fill all fields');
        return;
      }

      const response = await FinanceService.allocateFundsToBorrower(invoiceId, borrower, amount);
      toast.success(`Funds allocated: ${response.tx_hash}`);
    } catch (error: any) {
      toast.error(error?.message || 'Allocation failed');
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Allocate Funds</h1>
      <label>Invoice ID</label>
      <Input value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} />

      <label>Borrower Address</label>
      <Input value={borrower} onChange={(e) => setBorrower(e.target.value)} />

      <label>Amount in Wei</label>
      <Input value={amountWei} onChange={(e) => setAmountWei(e.target.value)} />

      <Button className="mt-4" onClick={handleSubmit}>Allocate</Button>
    </div>
  );
}
