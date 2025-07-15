'use client';

import { useEffect, useState } from 'react';
import { InvoicePoolService, InvoiceInfo } from '@/services/invoicePool.service';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'react-hot-toast';

export default function InvoicePoolDashboard() {
  const [poolBalance, setPoolBalance] = useState<number | null>(null);
  const [invoiceId, setInvoiceId] = useState('');
  const [invoiceInfo, setInvoiceInfo] = useState<InvoiceInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [depositAmount, setDepositAmount] = useState<number>();

  // fetch pool balance on mount
  useEffect(() => {
    (async () => {
      try {
        const bal = await InvoicePoolService.getPoolBalance();
        setPoolBalance(bal);
      } catch (e: any) {
        toast.error(e.message);
      }
    })();
  }, []);

  const handleFetchInvoice = async () => {
    setLoading(true);
    try {
      const info = await InvoicePoolService.getInvoiceInfo(invoiceId);
      setInvoiceInfo(info);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleYieldClaim = async() => {

    try {

        const response = await InvoicePoolService.claimYield();
        if(response){

            toast.success("Yield Claimed Successfully");

        }else{

            toast.error("Failed To Claim The Yield");

        }
        
    } catch (error: any) {

        console.log(error);

        toast.error(error.message);
        
    }

  }

  const handleDeposit = async() => {

    try {

        const response = await InvoicePoolService.deposit(0);
        if(!response){

            toast.error("Failed To Deposit Amount");
            return;

        }

        toast.success("Amount Deposited Successfully");

        
    } catch (error: any) {

        console.log(error);

        toast.error(error.message);
        
    }

  }

  return (
    <div className="max-w-lg mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Invoice Pool Dashboard</h1>
      <p>Pool Balance: <strong>{poolBalance ?? 0}</strong></p>

      <div className="space-y-4">
        <Button onClick={handleYieldClaim}>
          Claim Yield
        </Button>
      </div>

      <div className='space-y-4'>

        <h1>Deposit Funds</h1>

        <Input

            value={depositAmount}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDepositAmount(+e.target.value)}
            type='number'

        />
        <Button onClick={handleDeposit} disabled={!depositAmount}>

          Deposit Funds
        </Button>

      </div>

      <div className="space-y-4">
        <h1>Fetch Info</h1>
        <Input value={invoiceId} onChange={e => setInvoiceId(e.target.value)} placeholder="Invoice ID" />
        <Button disabled={!invoiceId || loading} onClick={handleFetchInvoice}>
          {loading ? 'Fetching...' : 'Fetch Invoice Info'}
        </Button>
      </div>

      {invoiceInfo && (
        <div className="bg-gray-100 p-4 rounded space-y-1">
          <h2 className="font-semibold">Invoice Info</h2>
          {Object.entries(invoiceInfo).map(([k, v]) => (
            <div key={k} className="flex justify-between text-sm">
              <span className="capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span>
              <span>{String(v)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
