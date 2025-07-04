'use client';

import { useEffect, useState } from 'react';
import { UserService } from '@/services/user.service';
import { UserOut } from '@/schemas/user';
import { AlertTriangle, Loader2 } from 'lucide-react';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await UserService.getAllUsers({ page, limit });
        setUsers(data);
      } catch (err: any) {
        console.error('[AdminUsersPage] Fetch error:', err);
        setError(err.message || 'Failed to load users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [page, limit]);

  const handlePageChange = (newPage: number) => {
    if (newPage > 0) setPage(newPage);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">User Management</h1>

      {loading && (
        <div className="flex items-center text-gray-600">
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          Loading users...
        </div>
      )}

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5" />
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="overflow-x-auto border rounded shadow">
          <table className="min-w-full text-sm table-auto">
            <thead className="bg-gray-50 text-gray-700 text-xs uppercase">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Mobile</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">KYC</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-2 truncate max-w-xs">{user.id}</td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.mobile_number}</td>
                  <td className="px-4 py-2">{user.role}</td>
                  <td className="px-4 py-2 capitalize">{user.kyc_status}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`inline-block rounded px-2 py-1 text-xs ${
                        user.is_active
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {user.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-xs text-gray-500">{new Date(user.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm">Page {page}</span>
            <button
              onClick={() => handlePageChange(page + 1)}
              className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
