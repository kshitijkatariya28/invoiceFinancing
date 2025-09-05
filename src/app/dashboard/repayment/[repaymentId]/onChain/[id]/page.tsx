'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { RepaymentService } from '@/services/repayment.service';
import { toast } from 'react-hot-toast';

export default function EscrowInfoPage() {
  // const { id:invoiceId } = useParams();
  const params = useParams();

  const invoiceId = params!.id;

  const [escrowData, setEscrowData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEscrow() {
      if (!invoiceId || typeof invoiceId !== 'string') return;
      try {
        const data = await RepaymentService.getEscrowInfo(invoiceId);
        setEscrowData(data);
      } catch (error: any) {
        toast.error(error?.message || 'Failed to fetch escrow information');
      } finally {
        setLoading(false);
      }
    }

    fetchEscrow();
  }, [invoiceId]);

  if (loading) return <p className="p-6">Loading escrow information...</p>;
  if (!escrowData) return <p className="p-6">No escrow data available.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">Escrow Info for Invoice #{invoiceId}</h1>
      <div className="space-y-4 text-sm">
        {Object.entries(escrowData).map(([key, value]) => (
          <div key={key} className="flex justify-between border-b py-2">
            <span className="font-semibold capitalize">{key.replace(/_/g, ' ')}:</span>
            <span className="text-right break-words max-w-[60%]">
              {typeof value === 'number' && key.toLowerCase().includes('time')
                ? new Date(value * 1000).toLocaleString()
                : String(value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
