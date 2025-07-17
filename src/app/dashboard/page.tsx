'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/hooks/useAuth';
import { Loader } from '@/components/ui/Loader';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

import DashboardMetrics from '@/components/dashboard/DashboardMetrics';
import ContractCard from '@/components/dashboard/ContractCard';
import InvoiceCard from '@/components/dashboard/InvoiceCard';
import DisputeCard from '@/components/dashboard/DisputeCard';
import NotificationCard from '@/components/dashboard/NotificationCard';
import PaymentDetails from '@/components/dashboard/PaymentDetails';

export default function DashboardPage() {
  const { user, loading, refresh } = useAuth();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    refresh();
    setReady(true);
  }, []);

  useEffect(() => {
    if (!loading && ready && !user) {
      router.push('/auth/login'); 
    }

      console.log("The user we are getting is", user);

  }, [loading, user, ready]);

  // if (loading || !ready || !user) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <Loader />
  //     </div>
  //   );
  // }

  return (
    <ErrorBoundary>
      <div className="space-y-6 p-4">
        <h1 className="text-2xl font-bold">Welcome, {user?.full_name || user?.email}</h1>

        <DashboardMetrics />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <ContractCard/>
            <InvoiceCard/>
          </div>

          <div className="space-y-4">
            <DisputeCard dispute={undefined}/>
            <NotificationCard />
            {/* <PaymentDetails /> */}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
