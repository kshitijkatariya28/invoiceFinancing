'use client';

import React, { useEffect, useState } from 'react';
import { AuditLogOut } from '@/schemas/audit';
import { AuditService } from '@/services/audit.service';
import { Loader2Icon, AlertCircleIcon } from 'lucide-react';
import { format } from 'date-fns';

const AdminAuditLogsPage = () => {
  const [audits, setAudits] = useState<AuditLogOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAudits = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await AuditService.listAuditLogs();
        setAudits(data);
      } catch (err: any) {
        console.error('[AdminAuditLogsPage] fetchAudits error:', err);
        setError(err?.message || 'Failed to load audit logs');
      } finally {
        setLoading(false);
      }
    };

    fetchAudits();
  }, []);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Audit Logs</h1>

      {loading ? (
        <div className="flex items-center gap-2 text-gray-600">
          <Loader2Icon className="animate-spin w-4 h-4" />
          Loading audit logs...
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded flex gap-2 items-start">
          <AlertCircleIcon className="w-5 h-5 mt-0.5" />
          <div>
            <p className="font-medium">Error:</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      ) : audits.length === 0 ? (
        <p className="text-gray-500">No audit logs available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-sm border rounded-lg">
            <thead className="bg-gray-100 text-sm text-left">
              <tr>
                <th className="px-4 py-2 border-b">User</th>
                <th className="px-4 py-2 border-b">Action</th>
                <th className="px-4 py-2 border-b">IP Address</th>
                <th className="px-4 py-2 border-b">User Agent</th>
                <th className="px-4 py-2 border-b">Timestamp</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-800">
              {audits.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b">{log.user_email || 'N/A'}</td>
                  <td className="px-4 py-2 border-b capitalize">{log.action}</td>
                  <td className="px-4 py-2 border-b">{log.ip_address || '-'}</td>
                  <td className="px-4 py-2 border-b truncate max-w-[250px]">{log.user_agent || '-'}</td>
                  <td className="px-4 py-2 border-b">
                    {format(new Date(log.created_at), 'dd MMM yyyy, hh:mm a')}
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

export default AdminAuditLogsPage;
