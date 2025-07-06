'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { AdminService } from '@/services/admin.service';
import { UserOut } from '@/schemas/user';
import { Button } from '@/components/ui/Button';
import { UserService } from '@/services/user.service';

export default function UserManagement() {
  const [users, setUsers] = useState<UserOut[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await UserService.getAllUsers();
      setUsers(data);
    } catch (err: any) {
      console.error('[UserManagement] Failed to fetch users:', err);
      setError('Unable to fetch users. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (userId: string, isActive: boolean) => {
    try {
      await UserService.updateUserStatus(userId, !isActive);
      toast.success(`User ${!isActive ? 'activated' : 'deactivated'} successfully.`);
      await fetchUsers();
    } catch (err: any) {
      console.error(`[UserManagement] Failed to update user ${userId}:`, err);
      toast.error('Failed to update user status.');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">User Management</h2>

      {error && <p className="text-red-600 mb-4">{error}</p>}
      {loading ? (
        <p className="text-gray-500">Loading users...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-left">ID</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Mobile</th>
                <th className="p-2 text-left">KYC</th>
                <th className="p-2 text-left">Status</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id} className="border-t">
                    <td className="p-2">{user.id.slice(0, 8)}...</td>
                    <td className="p-2">{user.email}</td>
                    <td className="p-2">{user.full_name || 'N/A'}</td>
                    <td className="p-2">{user.mobile_number || 'N/A'}</td>
                    <td className="p-2 capitalize">{user.kyc_status}</td>
                    <td className="p-2">{user.is_active ? 'Active' : 'Inactive'}</td>
                    <td className="p-2 space-x-2">
                      <Button
                        size="sm"
                        // variant={user.is_active ? 'destructive' : 'success'}
                        onClick={() => toggleUserStatus(user.id, user.is_active)}
                      >
                        {user.is_active ? 'Deactivate' : 'Activate'}
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-4 text-center text-gray-500">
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
