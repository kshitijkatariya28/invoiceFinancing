'use client';

import { useState, useEffect } from 'react';
import { FinanceService } from '@/services/finance.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { ethers } from 'ethers';
import { Loader } from '@/components/ui/Loader';
import { useParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

const TABS = [
  'Allocate Funds',
  'Deposit to Pool',
  'Withdraw from Pool',
  'Repay Funds',
  'Get Pool Balance',
  'Get Outstanding Debt',
];

export default function FinanceOnChainPage() {
  const [activeTab, setActiveTab] = useState('Allocate Funds');
  // const {id:invoiceId}: {id:string} = useParams();
  const params = useParams();
  const invoiceId = params!.id as string;
  const {user} = useAuth();

  // Common state
  const [amountWei, setAmountWei] = useState('');
  // const [invoiceId, setInvoiceId] = useState('');
  const [borrower, setBorrower] = useState('');
  const [outstandingDebt, setOutstandingDebt] = useState<string | null>(null);
  const [poolBalance, setPoolBalance] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAllocate = async () => {
    try {
      if (!invoiceId || !borrower || !amountWei) {
        toast.error('Fill all fields');
        return;
      }
      const amount = ethers.parseEther(amountWei)?.toString();
      const res = await FinanceService.allocateFundsToBorrower(invoiceId, borrower, +amount);
      toast.success(`Funds allocated: ${amountWei}`);
    } catch (err: any) {
      toast.error(err.message || 'Allocation failed');
    }finally{

      setAmountWei("");

    }
  };

  const handleDeposit = async () => {
    try {
      const amount = ethers.parseEther(amountWei).toString();
      if (isNaN(+amount)) {
        toast.error('Invalid amount');
        return;
      }
      const res = await FinanceService.depositToPool(+amount);
      toast.success(`Deposited: ${amountWei}`);
    } catch (err: any) {
      toast.error(err.message || 'Deposit failed');
    }finally{

      setAmountWei("");

    }
  };

  const handleWithdraw = async () => {
    try {
      const amount = ethers.parseEther(amountWei).toString();
      if (isNaN(+amount)) {
        toast.error('Invalid amount');
        return;
      }
      const res = await FinanceService.withdrawFromPool(+amount);
      toast.success(`Withdrawn: ${amountWei}`);
    } catch (err: any) {
      toast.error(err.message || 'Withdraw failed');
    }finally{

      setAmountWei("");

    }
  };

  const handleRepay = async () => {
    try {
      if (!invoiceId || !amountWei) {
        toast.error('Provide invoice ID and amount');
        return;
      }
      const amount = ethers.parseEther(amountWei).toString();
      const res = await FinanceService.repayFunds(invoiceId, +amount);
      toast.success(`Repaid: ${amountWei}`);
    } catch (err: any) {
      toast.error(err.message || 'Repayment failed');
    }finally{

      setAmountWei("");

    }
  };

  const fetchPoolBalance = async () => {
    try {
      setLoading(true);
      const res = await FinanceService.getPoolBalance();
      setPoolBalance(res.pool_balance);
    } catch (err: any) {
      toast.error(err.message || 'Failed to fetch pool balance');
    } finally {
      setLoading(false);
    }
  };

  const fetchOutstandingDebt = async () => {
    try {
      if (!invoiceId) {
        toast.error('Enter Invoice ID');
        return;
      }
      setLoading(true);
      const res = await FinanceService.getOutstandingDebt(invoiceId);
      setOutstandingDebt(res.outstanding_debt);
    } catch (err: any) {
      toast.error(err.message || 'Failed to fetch outstanding debt');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if(user){

      if (activeTab === 'Allocate Funds' && user?.role?.toLowerCase() !== 'admin') {
        setActiveTab('Deposit to Pool'); // or any other default
      }
    }
}, [user, activeTab]);


  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Finance On-Chain Operations</h1>

      {/* Tabs */}
      {/* <div className="flex flex-wrap gap-4 mb-6">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md border ${
              activeTab === tab ? 'bg-black text-white' : 'bg-white text-black'
            }`}
          >
            {tab}
          </button>
        ))}
      </div> */}
      {TABS.map((tab) => {
  // Hide "Allocate Funds" tab for non-admin users
  if (tab === 'Allocate Funds' && user?.role?.toLowerCase() !== 'admin') return null;

  return (
    <button
      key={tab}
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-2 rounded-md border ${
        activeTab === tab ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      {tab}
    </button>
  );
})}


      {/* Tab Content */}
      <div className="bg-white shadow rounded-lg p-6 space-y-4 mt-5">
        {activeTab === 'Allocate Funds' && (
          <>
            {/* <div>
              <label>Invoice ID</label>
              <Input value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} />
            </div> */}
            <div>
              <label>Borrower Address</label>
              <Input value={borrower} onChange={(e) => setBorrower(e.target.value)} />
            </div>
            <div>
              <label>Amount</label>
              <Input value={amountWei} onChange={(e) => setAmountWei(e.target.value)} />
            </div>
            <Button onClick={handleAllocate}>Allocate</Button>
          </>
        )}

        {activeTab === 'Deposit to Pool' && (
          <>
            <div>
              <label>Amount</label>
              <Input value={amountWei} onChange={(e) => setAmountWei(e.target.value)} />
            </div>
            <Button onClick={handleDeposit}>Deposit</Button>
          </>
        )}

        {activeTab === 'Withdraw from Pool' && (
          <>
            <div>
              <label>Amount</label>
              <Input value={amountWei} onChange={(e) => setAmountWei(e.target.value)} />
            </div>
            <Button onClick={handleWithdraw}>Withdraw</Button>
          </>
        )}

        {activeTab === 'Repay Funds' && (
          <>
            {/* <div>
              <label>Invoice ID</label>
              <Input value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} />
            </div> */}
            <div>
              <label>Amount</label>
              <Input value={amountWei} onChange={(e) => setAmountWei(e.target.value)} />
            </div>
            <Button onClick={handleRepay}>Repay</Button>
          </>
        )}

        {activeTab === 'Get Pool Balance' && (
          <>
            {loading ? (
              <div className="mt-4"><Loader /></div>
            ) : (
              <p className="text-lg">Current Pool Balance: {poolBalance ?? 'Not Fetched'}</p>
            )}
            <Button onClick={fetchPoolBalance}>Fetch Pool Balance</Button>
          </>
        )}

        {activeTab === 'Get Outstanding Debt' && (
          <>
            {/* <div>
              <label>Invoice ID</label>
              <Input value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} />
            </div> */}
            {loading ? (
              <div className="mt-4"><Loader /></div>
            ) : (
              <p className="text-lg">Outstanding Debt: {outstandingDebt ?? 'Not Fetched'}</p>
            )}
            <Button onClick={fetchOutstandingDebt}>Fetch Outstanding Debt</Button>
          </>
        )}
      </div>
    </div>
  );
}
