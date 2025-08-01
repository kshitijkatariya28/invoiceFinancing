'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FinanceService } from '@/services/finance.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function CreateSimpleBidPage() {
  const router = useRouter();

  const {financeId}: {financeId: string} = useParams();
  // const [financeId, setFinanceId] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!financeId || !amount.trim() || !description.trim()) {
      toast.error('Please fill all fields correctly');
      return;
    }

    setLoading(true);

    try {
      const response = await FinanceService.createSimpleBid({
        finance_id: financeId,
        amount,
        description,
      });

      toast.success(`Bid created successfully! ID: ${response.id}`);
      router.push(`/dashboard/finance`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create bid');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create Bid</h1>

      <div className="space-y-4">
        {/* <div>
          <label>Finance ID</label>
          <Input
            value={financeId}
            onChange={(e) => setFinanceId(e.target.value)}
            placeholder="Enter Finance ID"
          />
        </div> */}

        <div>
          <label>Amount</label>
          <Input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter Bid Amount"
          />
        </div>

        <div>
          <label>Description</label>
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Bid Description"
          />
        </div>

        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Submitting...' : 'Create Bid'}
        </Button>
      </div>
    </div>
  );
}
