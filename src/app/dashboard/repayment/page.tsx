'use client';

import { useEffect, useState } from 'react';
import { RepaymentService } from '@/services/repayment.service';
import { RepaymentOut } from '@/schemas/repayment';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function RepaymentListPage() {
  const [repayments, setRepayments] = useState<RepaymentOut[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await RepaymentService.listRepayments();
        setRepayments(data);
      } catch (err: any) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className='flex justify-between items-center w-full mb-10'>
      <h1 className="text-2xl font-bold mb-4">Repayment List</h1>
      <Link href={"/dashboard/repayment/createRepayment"}>
          <Button>Create Repayment</Button>
      </Link>

      </div>
      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Invoice ID</th>
            <th className="px-4 py-2">Amount</th>
            <th className="px-4 py-2">Currency</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {repayments.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="px-4 py-2">{r.id}</td>
              <Link href={`/dashboard/repayment/${r.invoice_id}/onChain`}>
                <td className="px-4 py-2">{r.invoice_id}</td>
              </Link>
              <td className="px-4 py-2">{r.amount?.slice(0, r.amount.indexOf(".")+3)}</td>
              <td className="px-4 py-2">{r.currency}</td>
              <td className="px-4 py-2">{(r as any).status || '—'}</td>
              <td className="px-4 py-2">
                <Button size="sm" onClick={() => router.push(`/dashboard/repayment/${r.id}`)}>
                  View
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
