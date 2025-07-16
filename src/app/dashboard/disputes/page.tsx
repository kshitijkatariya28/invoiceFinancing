'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { DisputeOut } from '@/schemas/dispute';
import { DisputeService } from '@/services/dispute.service';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';

export default function DisputeListPage() {
  const [disputes, setDisputes] = useState<DisputeOut[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    DisputeService.listAllDisputes()
      .then(setDisputes)
      .catch(err => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Disputes</h1>
        <Link href="/dashboard/disputes/createDispute" className="btn btn-primary">
          + New Dispute
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {disputes.map(d => (
          <Link
            key={d.id}
            href={`/dashboard/disputes/${d.id}`}
            className="p-4 border rounded-md hover:shadow transition"
          >
            <h3 className="font-semibold">Dispute #{d.id}</h3>
            <p className="text-sm text-gray-600">
              Invoice: {d.invoice_id} | Status: {d.status} | Created At: {new Date(d.created_at).toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
