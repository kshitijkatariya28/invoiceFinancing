'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { UserService } from '@/services/user.service';
import { UserOut } from '@/schemas/user';
import { AdminService } from '@/services/admin.service';

export default function KYCManagement() {
  const [users, setUsers] = useState<UserOut[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await UserService.getAllUsers();
      setUsers(response);
    } catch (err: any) {
      console.error('[KYCManagement] Failed to fetch users:', err);
      setError('Unable to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleKYCUpdate = async (userId: string, status: 'Approved' | 'Rejected') => {
    try {
      await UserService.updateKYCStatus(userId, status);
      toast.success(`KYC ${status.toLowerCase()} for user`);
      await fetchUsers();
    } catch (err: any) {
      console.error(`[KYCManagement] Failed to update KYC for user ${userId}:`, err);
      toast.error('Failed to update KYC status');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">KYC Management</h2>

      {error && <div className="text-red-600 mb-4">{error}</div>}
      {loading ? (
        <p className="text-gray-500">Loading user records...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-2">User ID</th>
                <th className="p-2">Email</th>
                <th className="p-2">Full Name</th>
                <th className="p-2">KYC Status</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="p-2">{user.id.slice(0, 8)}...</td>
                  <td className="p-2">{user.email}</td>
                  <td className="p-2">{user.full_name || 'N/A'}</td>
                  <td className="p-2 capitalize">{user.kyc_status}</td>
                  <td className="p-2 space-x-2">
                    <Button
                      size="sm"
                      // variant="success"
                      onClick={() => handleKYCUpdate(user.id, 'Approved')}
                      disabled={user.kyc_status === 'verified'}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleKYCUpdate(user.id, 'Rejected')}
                      disabled={user.kyc_status === 'rejected'}
                    >
                      Reject
                    </Button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-gray-500">
                    No users found.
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
