'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { FeeService } from '@/services/fee.service';
import { FeeOut, FeeUpdate } from '@/schemas/fee';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function FeeManagement() {
  const [fees, setFees] = useState<FeeOut[]>([]);
  const [updates, setUpdates] = useState<Record<string, FeeUpdate>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFees = async () => {
    setLoading(true);
    try {
      const response = await FeeService.listFees();
      setFees(response);
    } catch (err: any) {
      console.error('Error fetching fees:', err);
      setError(err.message || 'Failed to load fee configurations');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (id: string, key: keyof FeeUpdate, value: string) => {
    setUpdates((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [key]: parseFloat(value),
      },
    }));
  };

  const handleUpdate = async (id: string) => {
    const payload = updates[id];
    if (!payload) {
      toast.error('No changes to update');
      return;
    }

    try {
      await FeeService.updateFee(id, payload);
      toast.success('Fee updated successfully');
      setUpdates((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
      await fetchFees();
    } catch (err: any) {
      console.error('Failed to update fee:', err);
      toast.error(err.message || 'Update failed');
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Fee Configuration Management</h2>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      {loading ? (
        <p className="text-gray-500">Loading fees...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2">Fee ID</th>
                <th className="p-2">Type</th>
                <th className="p-2">Rate (%)</th>
                <th className="p-2">Flat Fee</th>
                <th className="p-2">Currency</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((fee) => (
                <tr key={fee.id} className="border-t">
                  <td className="p-2">{fee.id.slice(0, 8)}...</td>
                  <td className="p-2">{fee.fee_type}</td>
                  <td className="p-2">
                    <Input
                      type="number"
                      step="0.01"
                      defaultValue={fee.percentage_rate}
                      onChange={(e) =>
                        handleInputChange(fee.id, 'percentage_rate', e.target.value)
                      }
                    />
                  </td>
                  <td className="p-2">
                    <Input
                      type="number"
                      step="0.01"
                      defaultValue={fee.flat_fee}
                      onChange={(e) =>
                        handleInputChange(fee.id, 'flat_fee', e.target.value)
                      }
                    />
                  </td>
                  <td className="p-2">{fee.currency || 'N/A'}</td>
                  <td className="p-2">
                    <Button size="sm" onClick={() => handleUpdate(fee.id)}>
                      Save
                    </Button>
                  </td>
                </tr>
              ))}
              {fees.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No fee configurations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
