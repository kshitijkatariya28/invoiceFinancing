'use client';

import { useState, useEffect } from 'react';
import { FxService } from '@/services/fx.service';
import { FxFeeLedgerOut } from '@/schemas/fx';
import { fxFeeLedgerSchema, FxFeeLedgerFormInput } from '@/schemas/fx';
import { AutoForm } from '@/components/forms/AutoForm';
import { toast } from '@/components/ui/use-toast';

export default function FxFeeLedgerPage() {
  const [fxLedgers, setFxLedgers] = useState<FxFeeLedgerOut[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLedgers = async () => {
    try {
      setLoading(true);
      const data = await FxService.listFxFeeLedgers();
      setFxLedgers(data);
    } catch (err: any) {
      console.error('Failed to fetch FX ledgers', err);
      setError(err.message || 'Failed to fetch FX fee ledgers');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData: FxFeeLedgerFormInput) => {
    try {
      const created = await FxService.createFxFeeLedger(formData);
      toast({ title: 'FX Ledger Created', description: `ID: ${created.id}` });
      await fetchLedgers();
    } catch (err: any) {
      toast({
        title: 'Error',
        description: err.message || 'Failed to create FX fee ledger',
        variant: 'destructive',
      });
    }
  };

  useEffect(() => {
    fetchLedgers();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Create FX Fee Ledger</h1>
        <AutoForm<FxFeeLedgerFormInput>
          schema={fxFeeLedgerSchema}
          onSubmit={handleCreate}
        />
      </div>

      <div>
        <h2 className="text-xl font-semibold mt-8 mb-4">Ledger Entries</h2>
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : fxLedgers.length === 0 ? (
          <p className="text-gray-500">No FX fee ledgers found.</p>
        ) : (
          <div className="overflow-x-auto border rounded">
            <table className="min-w-full table-auto">
              <thead className="bg-gray-100 text-left text-sm font-semibold">
                <tr>
                  <th className="p-3">User</th>
                  <th className="p-3">Conversion</th>
                  <th className="p-3">Base</th>
                  <th className="p-3">Quote</th>
                  <th className="p-3">Fee (%)</th>
                  <th className="p-3">Fee Amt</th>
                  <th className="p-3">Created</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {fxLedgers.map((fx) => (
                  <tr key={fx.id} className="border-t hover:bg-gray-50">
                    <td className="p-3">{fx.user_id}</td>
                    <td className="p-3">{fx.conversion_type}</td>
                    <td className="p-3">
                      {fx.base_amount} {fx.base_currency}
                    </td>
                    <td className="p-3">
                      {fx.quote_amount} {fx.quote_currency}
                    </td>
                    <td className="p-3">{fx.fee_percentage}%</td>
                    <td className="p-3">{fx.fee_amount}</td>
                    <td className="p-3">{new Date(fx.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
