'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PlatformFeeOut } from '@/schemas/fee';
import { FeeService } from '@/services/fee.service';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

export default function FeeListPage() {
  const [fees, setFees] = useState<PlatformFeeOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFees() {
      try {
        const data = await FeeService.listPlatformFees();
        console.log("the response we are getting from list platform fee is", data)
        setFees(data);
      } catch (err: any) {
        setError(err.message);
        toast.error('Error loading platform fees');
      } finally {
        setLoading(false);
      }
    }
    fetchFees();
  }, []);

  if (loading) return <Loader />;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Platform Fees</h1>
        <Link href="/admin/fees/createFees" className="btn btn-primary">
          <Button>
            + New Fee
            </Button>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fees.map(f => (
          <Link
            key={f.id}
            href={`/admin/fees/${f.id}`}
            className="border rounded-md p-4 hover:shadow transition"
          >
            <h3 className="font-semibold">{f.role} — {f.fee_type}</h3>
            <p className="text-sm text-gray-600">
              {f.percentage}% + ₹{f.flat_amount || 0}, {f.currency}, Active: {f.is_active ? 'Yes' : 'No'}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
