'use client';

import { ContractService } from '@/services/contract.service';
import { DisputeService } from '@/services/dispute.service';
import { InvoiceService } from '@/services/invoice.service';
import { UserService } from '@/services/user.service';
import { WalletService } from '@/services/wallet.service';
import { useEffect, useState } from 'react';

import { useAuth } from '@/hooks/useAuth';

export default function DashboardMetrics() {

  const { user } = useAuth();
  // const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    invoices: 0,
    contracts: 0,
    disputes: 0,
    // walletBalance: 0,
    pendingKYC: false,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // const [invoices, contracts, disputes, kycStatus, wallets] = await Promise.all([
        const [invoices, contracts, disputes, kycStatus] = await Promise.all([
          InvoiceService.getMyInvoices(),
          ContractService.getMyContracts(),
          DisputeService.getMyDisputes(),
          UserService.getKYCStatus(),
          WalletService.getUserWallets('me'), // replace 'me' if needed
        ]);

        // const totalBalance = wallets.reduce((sum: any, wallet: any) => sum + parseFloat(wallet.balance || '0'), 0);

        setMetrics({
          invoices: invoices.length,
          contracts: contracts.length,
          disputes: disputes.length,
          // walletBalance: totalBalance,
          pendingKYC: kycStatus.kyc_status === 'pending',
        });
      } catch (error) {
        console.error('Error fetching metrics:', error);
      } finally {
        // setLoading(false);
      }
    };

    fetchData();
  }, []);

  // if (loading) return <Loader />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <MetricCard title="Invoices" value={metrics.invoices} />
      <MetricCard title="Contracts" value={metrics.contracts} />
      <MetricCard title="Disputes" value={metrics.disputes} />
      {/* <MetricCard title="Wallet Balance" value={`₹ ${metrics.walletBalance.toFixed(2)}`} /> */}
      <MetricCard title="KYC Pending" value={user?.kyc_status ? 'Yes' : 'No'} warning={metrics.pendingKYC} />
    </div>
  );
}

function MetricCard({ title, value, warning = false }: { title: string; value: string | number; warning?: boolean }) {
  return (
    <div
      className={`p-4 rounded-xl shadow border ${
        warning ? 'border-red-500 text-red-600' : 'border-gray-200'
      } bg-white dark:bg-gray-800`}
    >
      <div className="text-sm text-gray-500 dark:text-gray-300">{title}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}
