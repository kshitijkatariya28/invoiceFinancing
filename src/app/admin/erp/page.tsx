'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { ErpService } from '@/services/erp.service';
import { ErpIntegrationOut } from '@/schemas/erp';

const AdminErpPage = () => {
  const [integrations, setIntegrations] = useState<ErpIntegrationOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchERPIntegrations = async () => {
      try {
        setLoading(true);
        const data = await ErpService.listIntegrations?.();
        setIntegrations(data || []);
      } catch (err: any) {
        console.error('[AdminErpPage] fetchERPIntegrations:', err);
        setError(err?.message || 'Failed to load ERP integrations');
      } finally {
        setLoading(false);
      }
    };

    fetchERPIntegrations();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">ERP Integrations</h1>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-gray-500">
          <Loader2 className="animate-spin w-5 h-5" />
          <span>Loading integrations...</span>
        </div>
      ) : error ? (
        <div className="bg-red-100 text-red-800 p-4 rounded flex items-start gap-3">
          <AlertCircle className="w-5 h-5 mt-1" />
          <div>
            <p className="font-semibold">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      ) : integrations.length === 0 ? (
        <p className="text-gray-500">No ERP integrations found.</p>
      ) : (
        <div className="overflow-x-auto border rounded bg-white shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-4 py-2">Company Name</th>
                <th className="px-4 py-2">ERP System</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Created</th>
                <th className="px-4 py-2">Last Sync</th>
              </tr>
            </thead>
            <tbody>
              {integrations.map((erp) => (
                <tr key={erp.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{erp.company_name}</td>
                  <td className="px-4 py-2">{erp.erp_system}</td>
                  <td className="px-4 py-2 capitalize">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        erp.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {erp.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    {new Date(erp.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2">
                    {erp.last_synced_at
                      ? new Date(erp.last_synced_at).toLocaleString()
                      : 'Never'}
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

export default AdminErpPage;
