'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { FinanceService } from '@/services/finance.service';
import { Loader } from '@/components/ui/Loader';

export default function OutstandingDebtPage() {
  // const { invoiceId } = useParams();
  const params = useParams();

  const invoiceId = params!.invoiceId;
  
  const [debt, setDebt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof invoiceId === 'string') {
      FinanceService.getOutstandingDebt(invoiceId)
        .then((res) => setDebt(res.outstanding_debt))
        .catch(() => setDebt(null))
        .finally(() => setLoading(false));
    }
  }, [invoiceId]);

  if (loading) return <div className="text-center mt-8"><Loader /></div>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Outstanding Debt</h1>
      <p className="text-lg font-medium">Invoice ID: {invoiceId}</p>
      <p className="text-lg">Outstanding Debt: {debt ?? 'N/A'} Wei</p>
    </div>
  );
}
