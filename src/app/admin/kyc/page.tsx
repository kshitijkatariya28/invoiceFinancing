'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, Loader2, ShieldCheck, ShieldX } from 'lucide-react';
import { KYCService } from '@/services/kyc.service';
import { KYCDocumentOut } from '@/schemas/kyc';
import { formatDate } from '@/lib/formatters';

export default function KYCManagementPage() {
  const [documents, setDocuments] = useState<KYCDocumentOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchKYCData = async () => {
      try {
        const result = await KYCService.getAllDocuments();
        setDocuments(result);
      } catch (err: any) {
        console.error('[KYCManagementPage] Error:', err);
        setError(err.message || 'Failed to load KYC documents');
      } finally {
        setLoading(false);
      }
    };

    fetchKYCData();
  }, []);

  const handleStatusChange = async (id: string, status: 'verified' | 'rejected') => {
    try {
      await KYCService.updateDocumentStatus(id, status);
      setDocuments((prev) =>
        prev.map((doc) => (doc.id === id ? { ...doc, status } : doc))
      );
    } catch (err: any) {
      console.error(`[KYCManagementPage] Failed to update status for ${id}:`, err);
      alert('Failed to update status: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48 text-gray-600">
        <Loader2 className="animate-spin mr-2 h-5 w-5" />
        Loading KYC documents...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 text-red-800 p-4 rounded max-w-xl mx-auto mt-8">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">KYC Document Review</h1>

      {documents.length === 0 ? (
        <p className="text-gray-500">No KYC documents submitted yet.</p>
      ) : (
        <div className="overflow-x-auto border rounded shadow-sm">
          <table className="min-w-full table-auto text-sm">
            <thead className="bg-gray-50 text-xs text-gray-700 uppercase">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3">File</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{doc.user_id}</td>
                  <td className="px-4 py-2">{doc.document_type}</td>
                  <td className="px-4 py-2 capitalize">{doc.status}</td>
                  <td className="px-4 py-2">{formatDate(doc.created_at)}</td>
                  <td className="px-4 py-2">
                    <a
                      href={doc.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </a>
                  </td>
                  <td className="px-4 py-2 space-x-2">
                    <button
                      onClick={() => handleStatusChange(doc.id, 'verified')}
                      className="text-green-600 hover:text-green-800"
                      title="Approve"
                    >
                      <ShieldCheck className="w-5 h-5 inline" />
                    </button>
                    <button
                      onClick={() => handleStatusChange(doc.id, 'rejected')}
                      className="text-red-600 hover:text-red-800"
                      title="Reject"
                    >
                      <ShieldX className="w-5 h-5 inline" />
                    </button>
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
