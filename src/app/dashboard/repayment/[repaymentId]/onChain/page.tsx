'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { RepaymentService } from '@/services/repayment.service';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

import { useAuth } from '@/hooks/useAuth';
import { ethers } from "ethers";
import Link from 'next/link';

export default function RepaymentOnChainPage() {
  // const { repaymentId:invoiceId } = useParams();
  const params = useParams();

  const invoiceId = params!.repaymentId;

  const {user} = useAuth();
  const [tab, setTab] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const [depositAmount, setDepositAmount] = useState('');
  const [lockPeriod, setLockPeriod] = useState('');

  const [releaseRecipient, setReleaseRecipient] = useState('');
  const [refundPayer, setRefundPayer] = useState('');

  // const [escrowInfo, setEscrowInfo] = useState<any>(null);
  const [depositedAmount, setDepositedAmount] = useState('');
  const [settlementTime, setSettlementTime] = useState('');


  const handleAction = async (
    action: () => Promise<any>,
    label: string,
    onSuccess?: (data: any) => void
  ) => {
    setLoading(true);
    try {
      const res = await action();
      if (res?.tx_hash) toast.success(`${label} successfull`);
      else toast.success(`${label} successful`);

      if (onSuccess) onSuccess(res);
    } catch (err: any) {
      toast.error(err.message || `${label} failed`);
    } finally {
      setLoading(false);
    }
  };


  if (!invoiceId || typeof invoiceId !== 'string') {
    return <p className="p-6">Invalid invoice ID.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-bold">On‑Chain Actions for Repayment Invoice  <br/>
        <Link href={`/dashboard/repayment/${invoiceId}/onChain/${invoiceId}`}>
            #{invoiceId}
            </Link></h1>

      <div className="flex flex-wrap gap-4">
        {['Deposit', 'Release', 'Refund', 'Deposited Amount', 'Settlement Time'].map((label, i) => {

            if(label === "Refund" && user?.role?.toLowerCase() !== "admin") return null;
          return(
          <Button key={label} variant={tab === i ? 'default' : 'outline'} onClick={() => setTab(i)}>
            {label}
          </Button>
        )}
          
        )}
      </div>

      {tab === 0 && (
        <div className="space-y-4 border p-4 rounded">
          <h2 className="text-lg font-semibold">Deposit On‑Chain</h2>
          <div>
            <label>Amount</label>
            <Input type="number" value={depositAmount} onChange={(e) => setDepositAmount(e.target.value)} />
          </div>
          <div>
            <label>Lock Period (Seconds)</label>
            <Input type="number" value={lockPeriod} onChange={(e) => setLockPeriod(e.target.value)} />
          </div>
          <Button
            disabled={loading}
            onClick={() =>
              handleAction(
                () => RepaymentService.depositOnChain(invoiceId.trim(), Number(lockPeriod), Number(ethers.parseUnits(depositAmount?.toString(), 18))),
                'Deposit On‑Chain'
              )
            }
          >
            Submit Deposit
          </Button>
        </div>
      )}

      {tab === 1 && (
        <div className="space-y-4 border p-4 rounded">
          <h2 className="text-lg font-semibold">Release to Financier</h2>
          <div>
            <label>Recipient Address</label>
            <Input value={releaseRecipient} onChange={(e) => setReleaseRecipient(e.target.value)} />
          </div>
          <Button
            disabled={loading}
            onClick={() =>
              handleAction(
                () => RepaymentService.releaseToFinancier(invoiceId, releaseRecipient),
                'Release To Financier'
              )
            }
          >
            Submit Release
          </Button>
        </div>
      )}

      {tab === 2 && (
        <div className="space-y-4 border p-4 rounded">
          <h2 className="text-lg font-semibold">Refund to Payer</h2>
          <div>
            <label>Payer Address</label>
            <Input value={refundPayer} onChange={(e) => setRefundPayer(e.target.value)} />
          </div>
          <Button
            disabled={loading}
            onClick={() =>
              handleAction(() => RepaymentService.refundToPayer(invoiceId, refundPayer), 'Refund to Payer')
            }
          >
            Submit Refund
          </Button>
        </div>
      )}

      {/* {tab === 3 && (
        <div className="space-y-4 border p-4 rounded">
          <h2 className="text-lg font-semibold">Escrow Info</h2>
          <Button
            disabled={loading}
            onClick={() => handleAction(() => RepaymentService.getEscrowInfo(invoiceId), 'Fetch Escrow Info', setEscrowInfo)}
          >
            Get Escrow Info
          </Button>
          {escrowInfo && (
            <pre className="bg-gray-100 text-sm p-4 rounded whitespace-pre-wrap overflow-auto">
              {JSON.stringify(escrowInfo, null, 2)}
            </pre>
          )}
        </div>
      )} */}

      {tab === 3 && (
        <div className="space-y-4 border p-4 rounded">
          <h2 className="text-lg font-semibold">Deposited Amount</h2>
          <Button
            disabled={loading}
            onClick={() =>
              handleAction(
                () => RepaymentService.getDepositedAmount(invoiceId),
                'Fetch Deposited Amount',
                (res) => setDepositedAmount(res.amount_wei)
              )
            }
          >
            Get Deposited Amount
          </Button>
          {depositedAmount  && <p className="text-sm">Deposited: <br/> <strong>{depositedAmount}</strong></p>}
        </div>
      )}

      {tab === 4 && (
        <div className="space-y-4 border p-4 rounded">
          <h2 className="text-lg font-semibold">Settlement Time</h2>
          <Button
            disabled={loading}
            onClick={() =>
              handleAction(
                () => RepaymentService.getSettlementTime(invoiceId),
                'Fetch Settlement Time',
                (res) => setSettlementTime(new Date(res.settlement_time * 1000).toLocaleString())
              )
            }
          >
            Get Settlement Time
          </Button>
          {settlementTime && <p className="text-sm">Settlement Time: <strong>{settlementTime}</strong></p>}
        </div>
      )}
    </div>
  );
}
