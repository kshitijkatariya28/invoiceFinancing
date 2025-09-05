'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { InvoicePoolService } from '@/services/invoicePool.service';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function ManageInvoicePage() {
  // const { invoiceId }: {invoiceId: string} = useParams();
  const params = useParams();

  const invoiceId = params!.invoiceId as string;
  const [outstanding, setOutstanding] = useState<number | null>(null);

  useEffect(() => {

    const fetchData = async() => {

        try {

        const outstanding = await InvoicePoolService.getOutstandingDebt(invoiceId);
        setOutstanding(outstanding);

        } catch (error: any) {

            console.log(error);

            toast.error(error.message);
            
        }

    }

    if (invoiceId) {

        fetchData();
    }
  }, [invoiceId]);



  const handleRepayment = async() => {

    try {

        const response = await InvoicePoolService.repay();

        if(!response){

            toast.error("Failed To Do the Repayment");
            return;

        }

        toast.success("Repayment Done successfully");
        
    } catch (error: any) {

        console.log(error);
        toast.error(error.message);
        
    }

  }
  const handleLiquidity = async() => {

    try {

        const response = await InvoicePoolService.liquidate(invoiceId);

        if(!response){

            toast.error("Failed To Liquidate");
            return;

        }

        toast.success("Liquidate Done successfully");
        
    } catch (error: any) {

        console.log(error);
        toast.error(error.message);
        
    }

  }

  if (!invoiceId) return <p>Invoice ID missing.</p>;

  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Manage Invoice #{invoiceId}</h1>
      <p>Outstanding Debt: <strong>{outstanding ?? 0}</strong></p>

      <div className="space-y-4">
        <Button onClick={handleRepayment}>
          Repay
        </Button>
        <Button variant="destructive" onClick={handleLiquidity}>
          Liquidate
        </Button>
      </div>
    </div>
  );
}
