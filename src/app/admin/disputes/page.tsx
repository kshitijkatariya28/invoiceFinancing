'use client';

import { useEffect, useState } from 'react';
import { DisputeOut, DisputeUpdate } from '@/schemas/dispute';
import { DisputeService } from '@/services/dispute.service';
import { toast } from 'react-hot-toast';

export default function AdminDisputesPage() {
  const [disputes, setDisputes] = useState<DisputeOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllDisputes = async () => {
    setLoading(true);
    setError(null);
    try {
      const all = await DisputeService.listAllDisputes(); 
      console.log("The disputes we are getting from list all disputes are", all)
      setDisputes(all);
    } catch (err: any) {
      console.error('[AdminDisputesPage] Failed to load:', err);
      setError('Failed to load disputes');
      toast.error('Failed to load disputes');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (disputeId: string, newStatus: DisputeUpdate['status']) => {
    try {
      await DisputeService.updateDispute(disputeId, { status: newStatus });
      toast.success(`Dispute marked as ${newStatus}`);
      fetchAllDisputes();
    } catch (err: any) {
      console.error(`[AdminDisputesPage] Failed to update ${disputeId}:`, err);
      toast.error('Failed to update status');
    }
  };

  useEffect(() => {
    fetchAllDisputes();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Admin Dispute Triage</h1>

      {loading && <p className="text-gray-500">Loading disputes...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && disputes.length === 0 && <p>No disputes found.</p>}

      {!loading && disputes.length > 0 && (
        <div className="overflow-x-auto border rounded-md">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-2">User</th>
                <th className="px-4 py-2">Invoice</th>
                <th className="px-4 py-2">Reason</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Created</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {disputes.map((d) => (
                <tr key={d.id} className="border-t">
                  <td className="px-4 py-2">{d.user_id}</td>
                  <td className="px-4 py-2">{d.invoice_id}</td>
                  <td className="px-4 py-2">{d.reason}</td>
                  <td className="px-4 py-2 capitalize">{d.status}</td>
                  <td className="px-4 py-2">{new Date(d.created_at).toLocaleString()}</td>
                  <td className="px-4 py-2 space-x-2">
                    {/* {d.status !== 'resolved' && (
                      <button
                        className="px-2 py-1 bg-green-500 text-white text-xs rounded"
                        onClick={() => handleUpdateStatus(d.id, 'resolved')}
                      >
                        Resolve
                      </button>
                    )}
                    {d.status !== 'escalated' && (
                      <button
                        className="px-2 py-1 bg-yellow-500 text-white text-xs rounded"
                        onClick={() => handleUpdateStatus(d.id, 'escalated')}
                      >
                        Escalate
                      </button>
                    )} */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
