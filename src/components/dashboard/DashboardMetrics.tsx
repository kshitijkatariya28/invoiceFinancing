'use client';

import { ContractService } from '@/services/contract.service';
import { DisputeService } from '@/services/dispute.service';
import { InvoiceService } from '@/services/invoice.service';
import { UserService } from '@/services/user.service';
import { WalletService } from '@/services/wallet.service';
import { useEffect, useState } from 'react';

import { useAuth } from '@/hooks/useAuth';
import { BuyerPendingInvoices, FinancedInvoiceOfUser, InvoiceOut, InvoicesFinancedByFinancier } from '@/schemas/invoice';
import { UserOut } from '@/schemas/user';
import { AllDisputesForAUser } from '@/schemas/dispute';
import Link from 'next/link';

export default function DashboardMetrics({user}: {user: UserOut}) {

  // const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<{invoices: number, disputes: number | undefined, pendingKYC: boolean}>({
    invoices: 0,
    disputes: 0,
    pendingKYC: false,
  });

  const [financedInvoices, setFinancedInvoices] = useState<number>(0);
  const [invoicesFinanced, setInvoicesFinanced] = useState<number>(0);
  const [amountToPay, setAmountToPay] = useState<number>(0);

  const getFinancedInvoicesForUser = async(): Promise<void> => {

    try {
      
      const response = await InvoiceService.getFinancedInvoicesOfAUser();

      // console.log("The response we are getting from getFinanced Invoices of a user", response);

      setFinancedInvoices((response as FinancedInvoiceOfUser[])?.length)

      // setFinancedInvoices(response as FinancedInvoiceOfUser[]);

    } catch (error) {

      console.log(error);
      
    }

  }
  const getInvoicesFinanced = async(): Promise<void> => {

    try {
      
      const response = await InvoiceService.getInvoicesFinancedByFinancier();

      // console.log("The response we are getting from invoices financed by financier", response);

      setInvoicesFinanced((response as InvoicesFinancedByFinancier[])?.length)

      // setFinancedInvoices(response as FinancedInvoiceOfUser[]);

    } catch (error) {

      console.log(error);
      
    }

  }
  const getBuyerPendingInvoices = async(): Promise<void> => {

    try {
      
      const response = await InvoiceService.getBuyerPendingInvoices();

      console.log("The response we are getting from buyer pending invoices", response);

      // const amountToRepayArray = (response as BuyerPendingInvoices[])?.map((invoice: BuyerPendingInvoices) => invoice?.invoices?.amount_to_pay);

      // const amountToRepay = amountToRepayArray?.reduce((total: number, value: number) => total + value, 0);

      // console.log("The amount to repay", amountToRepay);

      setAmountToPay((response as BuyerPendingInvoices)?.total_outstanding);

    } catch (error) {

      console.log(error);
      
    }

  }

  useEffect(() => {

    if(!user) return;

    const fetchData = async () => {
      try {
        const [invoices, disputes, kycStatus] = await Promise.allSettled([
          InvoiceService.listInvoices(),
          DisputeService.getMyDisputes(),
          UserService.getKYCStatus(),
        ]);


        const allInvoices = invoices?.status === "fulfilled" ? invoices?.value : [];
        const allDisputes: AllDisputesForAUser | undefined = disputes?.status === "fulfilled" ? disputes?.value as AllDisputesForAUser : undefined;
        const statusKyc = kycStatus?.status === "fulfilled" ? kycStatus?.value : false;

        console.log("The disputes we are getting are", allDisputes);

        setMetrics({
          invoices: user?.role?.toLowerCase() === "supplier" ? allInvoices.filter((invoice: InvoiceOut) => (invoice?.supplier_name?.toLowerCase() === user?.username?.toLowerCase() && invoice?.status?.toLowerCase() !== "draft"))?.length : allInvoices?.filter((invoice: InvoiceOut) => invoice?.buyer_name?.toLowerCase() === user?.username?.toLowerCase())?.length,
          disputes: allDisputes && (+allDisputes?.disputes_against as number + +allDisputes?.disputes_raised as number) as number,
          pendingKYC: statusKyc && typeof statusKyc === 'object' && (statusKyc.kyc_status === 'pending'),
        });

      } catch (error) {
        console.error('Error fetching metrics:', error);
      } 
    };

    if(user?.role?.toLowerCase()  === "supplier"){

      getFinancedInvoicesForUser();

    }else if(user?.role?.toLowerCase() === "financier"){

      getInvoicesFinanced()

    }else{

      getBuyerPendingInvoices()

    }

    
    // (user?.role?.toLowerCase() === "supplier" && getFinancedInvoicesForUser());
    // (user?.role?.toLowerCase() === "financier" && getInvoicesFinanced());
    // (user?.role?.toLowerCase() === "buyer" && getBuyerPendingInvoices());    
    fetchData();

  }, [user]);


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <MetricCard title="Invoices" value={metrics.invoices} />
      <MetricCard title="Disputes" value={metrics.disputes as number} />
      <MetricCard title="KYC Pending" value={user?.kyc_status ? 'Yes' : 'No'} warning={metrics.pendingKYC} />

      <MetricCard title={
        user?.role?.toLowerCase() === "supplier" ? "Financed Invoices" 
        : 
        user?.role?.toLowerCase() === "financier" ? "Invoices Financed"
        :
        user?.role?.toLowerCase() === "buyer" ? "Amount To Pay" 
        : 
        "Loading..."
      
      } 
      value={

        user?.role?.toLowerCase() === "supplier" ? financedInvoices
        :
        user?.role?.toLowerCase() === "financier" ? invoicesFinanced
        :
        user?.role?.toLowerCase() === "buyer" ? `${amountToPay} JNFTC`
        : 
        "Loading..."

      } />


    </div>
  );
}

// function MetricCard({ title, value, warning = false }: { title: string; value: string | number | null; warning?: boolean }) {
//   return (
//     <div
//       className={`p-4 rounded-xl shadow border ${
//         warning ? 'border-red-500 text-red-600' : 'border-gray-200'
//       } bg-white dark:bg-gray-800`}
//     >
//       <div className="text-[10px] text-gray-500 dark:text-gray-300">{title}</div>
//       <div className="text-2xl font-semibold">{value}</div>
//     </div>
//   );
// }


function MetricCard({ title, value, warning = false }: { title: string; value: string | number | null; warning?: boolean }) {
  return (
    <div
      className={`p-4 rounded-xl shadow border ${
        warning ? 'border-red-500 text-red-600' : 'border-gray-200'
      } bg-white dark:bg-gray-800`}
    >
      <div className="text-[20px] text-gray-500 dark:text-gray-300">{title}</div>

      {
        value?.toString()?.toLowerCase() === "yes"
        
        ?

        <div className='flex items-center justify-between'>

          <div className="text-2xl font-semibold">{value}</div>
          <Link href={`/dashboard/kyc`}>
          <div className="text-[12px] text-blue-500 font-semibold underline">Complete Your KYC</div>
          </Link>
        </div>
        :
        
        <div className="text-2xl font-semibold">{value}</div>

      }
    </div>
  );
}
