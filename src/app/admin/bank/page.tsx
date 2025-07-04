'use client';

import { useEffect, useState } from 'react';
import { BankOut } from '@/schemas/bank';
import { BankService } from '@/services/bank.service';
import { AlertCircleIcon, Loader2Icon, PlusIcon } from 'lucide-react';
import Link from 'next/link';

const AdminBankListPage = () => {
  const [banks, setBanks] = useState<BankOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBanks = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await BankService.listBanks();
        setBanks(data);
      } catch (err: any) {
        console.error('[AdminBankListPage] fetchBanks error:', err);
        setError(err?.message || 'Failed to load banks');
      } finally {
        setLoading(false);
      }
    };

    fetchBanks();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Bank Accounts</h1>
        <Link
          href="/admin/bank/create"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          <PlusIcon className="w-4 h-4" />
          Add Bank
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-gray-600">
          <Loader2Icon className="animate-spin w-4 h-4" />
          Loading banks...
        </div>
      ) : error ? (
        <div className="bg-red-100 text-red-700 p-4 border border-red-200 rounded flex gap-2">
          <AlertCircleIcon className="w-5 h-5 mt-0.5" />
          <div>
            <p className="font-semibold">Error loading banks</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      ) : banks.length === 0 ? (
        <p className="text-gray-500">No bank accounts configured.</p>
      ) : (
        <div className="overflow-x-auto border rounded-md shadow-sm">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-gray-100 border-b text-left">
              <tr>
                <th className="px-4 py-2">Bank Name</th>
                <th className="px-4 py-2">Account Number</th>
                <th className="px-4 py-2">IFSC Code</th>
                <th className="px-4 py-2">Account Type</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {banks.map((bank) => (
                <tr key={bank.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{bank.bank_name}</td>
                  <td className="px-4 py-2">{bank.account_number}</td>
                  <td className="px-4 py-2">{bank.ifsc_code}</td>
                  <td className="px-4 py-2 capitalize">{bank.account_type}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        bank.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {bank.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <Link
                      href={`/admin/bank/${bank.id}/edit`}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBankListPage;
