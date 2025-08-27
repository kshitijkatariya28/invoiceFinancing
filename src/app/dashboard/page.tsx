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
import { InvoiceService } from '@/services/invoice.service';
import toast from 'react-hot-toast';
import { InvoiceOut } from '@/schemas/invoice';
import { UserOut } from '@/schemas/user';

export default function DashboardPage() {
  const { user, loading, refresh } = useAuth();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string>("");
  const [invoices, setInvoices] = useState<InvoiceOut[] | null>(null);



  useEffect(() => {
    refresh();
    setReady(true);

    const fetchInvoices = async () => {
      try {
        const data = await InvoiceService.listInvoices();

        // console.log("All Invoices are", data)

        if (data) {
          setInvoices(data);
        } else {
          toast.error('Failed To Load Invoices');
          return;
        }
      } catch (err: any) {
        const msg = err?.message || 'Failed to load invoices';
        setError(msg);
        toast.error(msg);
      }
    };

    fetchInvoices();
  }, []);

  useEffect(() => {
    if (!loading && ready && !user) {
      router.push('/auth/login');
    }
    console.log("The user we are getting is", user);

  }, [loading, user, ready]);


  return (
    <ErrorBoundary>
      <div className="space-y-6 p-4">
        <h1 className="text-2xl font-bold">Welcome, {user?.full_name || user?.email}</h1>

        <DashboardMetrics user={user as UserOut}/>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {/* <ContractCard /> */}
            {/* <InvoiceCard /> */}
          </div>

          <div className="space-y-4">
            {/* <DisputeCard dispute={undefined} /> */}
            {/* <NotificationCard /> */}
            {/* <PaymentDetails /> */}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
