'use client';

import React, { useEffect, useState } from 'react';
import { DisputeOut, DisputeUpdate } from '@/schemas/dispute';
import { DisputeService } from '@/services/dispute.service';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'react-hot-toast';

const statuses = ['open', 'resolved', 'escalated'] as const;

export default function DisputeManagement() {
  const [disputes, setDisputes] = useState<DisputeOut[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, Partial<DisputeUpdate>>>({});

  const fetchDisputes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await DisputeService.listDisputesForUser(''); // Admin endpoint should list all disputes
      setDisputes(response);
    } catch (err: any) {
      console.error('Failed to load disputes:', err);
      setError(err.message || 'Error fetching disputes');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: string) => {
    const update = selected[id];
    if (!update?.status && !update?.resolution_note) {
      toast.error('Please provide a status or resolution note');
      return;
    }

    try {
      await DisputeService.updateDispute(id, update as DisputeUpdate);
      toast.success('Dispute updated successfully');
      await fetchDisputes();
    } catch (err: any) {
      console.error('Failed to update dispute:', err);
      toast.error(err.message || 'Failed to update dispute');
    }
  };

  useEffect(() => {
    fetchDisputes();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Dispute Management</h2>

      {error && <div className="text-red-600 mb-4">{error}</div>}
      {loading ? (
        <div className="text-gray-500">Loading disputes...</div>
      ) : disputes.length === 0 ? (
        <div className="text-gray-500">No disputes found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2">ID</th>
                <th className="p-2">Invoice</th>
                <th className="p-2">User</th>
                <th className="p-2">Reason</th>
                <th className="p-2">Status</th>
                <th className="p-2">Resolution Note</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {disputes.map((dispute) => (
                <tr key={dispute.id} className="border-t hover:bg-gray-50">
                  <td className="p-2">{dispute.id.slice(0, 6)}...</td>
                  <td className="p-2">{dispute.invoice_id}</td>
                  <td className="p-2">{dispute.user_id}</td>
                  <td className="p-2">{dispute.reason}</td>
                  <td className="p-2">


                    <Select
                      value={selected[dispute.id]?.status || dispute.status}
                      onValueChange={(value) =>
                        setSelected((prev) => ({
                          ...prev,
                          [dispute.id]: {
                            ...(prev[dispute.id] || {}),
                            status: value as DisputeUpdate["status"], // optional cast to narrow the value type
                          },
                        }))
                      }
                    >


                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}


                    </Select>
                  </td>
                  <td className="p-2">
                    <Textarea
                      placeholder="Add notes..."
                      value={selected[dispute.id]?.resolution_note || ''}
                      onChange={(e) =>
                        setSelected((prev) => ({
                          ...prev,
                          [dispute.id]: {
                            ...prev[dispute.id],
                            resolution_note: e.target.value,
                          },
                        }))
                      }
                    />
                  </td>
                  <td className="p-2">
                    <Button size="sm" onClick={() => handleUpdate(dispute.id)}>
                      Save
                    </Button>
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
