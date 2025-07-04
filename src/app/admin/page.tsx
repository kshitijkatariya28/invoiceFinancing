'use client';

import { useEffect, useState } from 'react';
import { AdminService } from '@/services/admin.service';
import { AdminDashboardMetrics } from '@/schemas/admin';
import { Card, CardContent } from '@/components/ui/Card';
import { Loader } from '@/components/ui/Loader';
import { toast } from '@/components/ui/use-toast';

export default function AdminHomePage() {
  const [data, setData] = useState<AdminDashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const response = await AdminService.getDashboardMetrics();
      setData(response);
    } catch (err: any) {
      console.error('Failed to load admin metrics:', err);
      setError(err.message || 'Unable to load dashboard data.');
      toast({
        title: 'Error loading admin dashboard',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      {loading && <Loader />}

      {error && (
        <p className="text-red-600 text-sm font-medium">
          {error}
        </p>
      )}

      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardContent>
              <h3 className="text-lg font-semibold">Total Users</h3>
              <p className="text-2xl">{data.total_users}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h3 className="text-lg font-semibold">Pending KYC</h3>
              <p className="text-2xl">{data.pending_kyc}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h3 className="text-lg font-semibold">Active Contracts</h3>
              <p className="text-2xl">{data.active_contracts}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h3 className="text-lg font-semibold">Total Volume</h3>
              <p className="text-2xl">${data.total_volume.toFixed(2)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h3 className="text-lg font-semibold">Disputes Open</h3>
              <p className="text-2xl">{data.disputes_open}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h3 className="text-lg font-semibold">Failed Transactions</h3>
              <p className="text-2xl">{data.failed_transactions}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
