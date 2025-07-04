'use client';

import { useEffect, useState } from 'react';
import { DisputeOut } from '@/schemas/dispute';
import { DisputeService } from '@/services/dispute.service';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'react-hot-toast';

export default function DisputesPage() {
  const { user } = useAuth();
  const [disputes, setDisputes] = useState<DisputeOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDisputes = async () => {
    if (!user?.id) return;

    setLoading(true);
    setError(null);

    try {
      const data = await DisputeService.listDisputesForUser(user.id);
      setDisputes(data);
    } catch (err: any) {
      console.error('[DisputesPage] Error fetching disputes:', err);
      toast.error(err.message || 'Failed to load disputes');
      setError('Unable to fetch disputes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDisputes();
  }, [user?.id]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">My Disputes</h1>

      {loading && <p className="text-gray-500">Loading disputes...</p>}

      {!loading && error && (
        <p className="text-red-500 font-medium">{error}</p>
      )}

      {!loading && !error && disputes.length === 0 && (
        <p className="text-gray-600">You have not submitted any disputes yet.</p>
      )}

      {!loading && disputes.length > 0 && (
        <div className="overflow-x-auto border rounded-md">
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="bg-gray-100 text-xs font-semibold uppercase">
              <tr>
                <th className="px-4 py-2">Invoice ID</th>
                <th className="px-4 py-2">Reason</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Created</th>
                <th className="px-4 py-2">Resolution Note</th>
              </tr>
            </thead>
            <tbody>
              {disputes.map((dispute) => (
                <tr key={dispute.id} className="border-t">
                  <td className="px-4 py-2">{dispute.invoice_id}</td>
                  <td className="px-4 py-2">{dispute.reason}</td>
                  <td className="px-4 py-2 capitalize">{dispute.status}</td>
                  <td className="px-4 py-2">{new Date(dispute.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{dispute.resolution_note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
