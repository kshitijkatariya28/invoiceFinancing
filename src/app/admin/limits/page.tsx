'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, Loader2, Pencil, Save } from 'lucide-react';
import { UserService } from '@/services/user.service';
import { UserLimitRead, UserLimitUpdate } from '@/schemas/limits';
import { formatDate } from '@/lib/formatters';
import { cn } from '@/lib/utils';

export default function AdminUserLimitsPage() {
  const [limits, setLimits] = useState<UserLimitRead[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number | ''>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchLimits = async () => {
      try {
        const data = await UserService.getUserLimits();
        setLimits(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load user limits');
      } finally {
        setLoading(false);
      }
    };
    fetchLimits();
  }, []);

  const startEditing = (limitId: string, currentValue: number) => {
    setEditing(limitId);
    setEditValue(currentValue);
  };

  const handleSave = async (limitId: string) => {
    if (editValue === '') return;
    setSaving(true);
    try {
      const payload: UserLimitUpdate = { limit_amount: Number(editValue) };
      const updated = await UserService.updateUserLimit(limitId, payload);
      setLimits((prev) =>
        prev.map((limit) => (limit.id === limitId ? updated : limit))
      );
      setEditing(null);
    } catch (err: any) {
      alert(err.message || 'Failed to update limit');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48 text-gray-600">
        <Loader2 className="animate-spin h-5 w-5 mr-2" />
        Loading limits...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto bg-red-100 text-red-700 p-4 rounded mt-6 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5" />
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Manage User Limits</h1>

      <div className="overflow-x-auto rounded border">
        <table className="min-w-full table-auto text-sm text-left">
          <thead className="bg-gray-100 text-xs uppercase text-gray-700">
            <tr>
              <th className="px-4 py-3">User ID</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {limits.map((limit) => (
              <tr key={limit.id} className="border-t">
                <td className="px-4 py-2">{limit.user_id}</td>
                <td className="px-4 py-2 capitalize">{limit.limit_type}</td>
                <td className="px-4 py-2">
                  {editing === limit.id ? (
                    <input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(Number(e.target.value))}
                      className="border rounded px-2 py-1 w-24"
                    />
                  ) : (
                    <span>{limit.limit_amount}</span>
                  )}
                </td>
                <td className="px-4 py-2">{formatDate(limit.created_at)}</td>
                <td className="px-4 py-2 space-x-2">
                  {editing === limit.id ? (
                    <button
                      onClick={() => handleSave(limit.id)}
                      disabled={saving}
                      className={cn(
                        'text-blue-600 hover:underline',
                        saving && 'opacity-50 cursor-not-allowed'
                      )}
                    >
                      <Save className="w-4 h-4 inline mr-1" />
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEditing(limit.id, limit.limit_amount)}
                      className="text-gray-600 hover:text-black"
                    >
                      <Pencil className="w-4 h-4 inline mr-1" />
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
