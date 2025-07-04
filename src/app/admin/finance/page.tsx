'use client';

import { useEffect, useState } from 'react';
import { Loader2, AlertTriangle } from 'lucide-react';
import { FinanceService } from '@/services/finance.service';
import { FinanceRequestOut, FinanceBidOut } from '@/schemas/finance';
import { formatDate } from '@/lib/formatters';

export default function AdminFinancePage() {
  const [requests, setRequests] = useState<FinanceRequestOut[]>([]);
  const [bids, setBids] = useState<FinanceBidOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFinanceData = async () => {
      try {
        const [reqRes, bidRes] = await Promise.all([
          FinanceService.getAllFinanceRequests(),
          FinanceService.getAllFinanceBids(),
        ]);
        setRequests(reqRes);
        setBids(bidRes);
      } catch (err: any) {
        console.error('[AdminFinancePage] Error fetching finance data:', err);
        setError(err.message || 'Failed to load finance data');
      } finally {
        setLoading(false);
      }
    };

    fetchFinanceData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10 text-gray-600">
        <Loader2 className="animate-spin w-5 h-5 mr-2" />
        Loading finance data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-10 bg-red-100 text-red-800 p-4 rounded">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Admin Finance Dashboard</h1>

      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-2">Finance Requests</h2>
        {requests.length === 0 ? (
          <p className="text-gray-500">No finance requests found.</p>
        ) : (
          <div className="overflow-x-auto border rounded">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-100 text-xs uppercase font-medium text-gray-700">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Invoice ID</th>
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{r.id.slice(0, 6)}...</td>
                    <td className="px-4 py-2">{r.invoice_id}</td>
                    <td className="px-4 py-2">{r.user_id}</td>
                    <td className="px-4 py-2">{r.amount_requested}</td>
                    <td className="px-4 py-2 capitalize">{r.status}</td>
                    <td className="px-4 py-2">{formatDate(r.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Finance Bids</h2>
        {bids.length === 0 ? (
          <p className="text-gray-500">No finance bids available.</p>
        ) : (
          <div className="overflow-x-auto border rounded">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-100 text-xs uppercase font-medium text-gray-700">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Request ID</th>
                  <th className="px-4 py-3">Financier</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Rate</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {bids.map((b) => (
                  <tr key={b.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{b.id.slice(0, 6)}...</td>
                    {/* <td className="px-4 py-2">{b.finance_request_id}</td> */}
                    <td className="px-4 py-2">{b.financier_id}</td>
                    {/* <td className="px-4 py-2">{b.amount_offered}</td> */}
                    <td className="px-4 py-2">{b.interest_rate}%</td>
                    <td className="px-4 py-2 capitalize">{b.status}</td>
                    <td className="px-4 py-2">{formatDate(b.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
