// 'use client';

// import { useEffect, useState } from 'react';
// import { useParams, useRouter } from 'next/navigation';
// import { FinanceService } from '@/services/finance.service';
// import { FinanceBidOut, FinanceBidUpdate } from '@/schemas/finance';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';
// import { toast } from 'react-hot-toast';

// export default function BidDetailPage() {
//   const { bidId } = useParams();
//   const router = useRouter();

//   const [bid, setBid] = useState<FinanceBidOut | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [editing, setEditing] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const [formData, setFormData] = useState<FinanceBidUpdate>({
//     amount_offered: 0,
//     interest_rate: 0,
//     tenor_days: 0,
//     notes: '',
//   });

//   useEffect(() => {
//     const fetchBid = async () => {
//       try {
//         if (typeof bidId === 'string') {
//           const data = await FinanceService.getFinanceBidById(bidId);

//           console.log("the bid data we are getting is", data);
//           setBid(data);
//           setFormData({
//             amount_offered: data.amount_offered,
//             interest_rate: data.interest_rate,
//             tenor_days: data.tenure,
//             notes: data.comments || '',
//           });
//         } else {
//           throw new Error('Invalid Bid ID');
//         }
//       } catch (err: any) {
//         setError(err?.message || 'Failed to fetch bid details');
//         toast.error(err?.message || 'Failed to fetch bid details');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBid();
//   }, [bidId]);

//   const handleUpdate = async () => {
//     if (!bid) return;
//     try {
//       const updated = await FinanceService.updateFinanceBid(bid.id, formData);
//       setBid(updated);
//       setEditing(false);
//       toast.success('Bid updated successfully');
//     } catch (err: any) {
//       toast.error(err?.message || 'Failed to update bid');
//     }
//   };

//   if (loading) return <p className="text-center mt-8">Loading bid...</p>;
//   if (error) return <p className="text-center text-red-600 mt-8">{error}</p>;
//   if (!bid) return <p className="text-center mt-8">Bid not found.</p>;

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-6">
//       <h1 className="text-2xl font-semibold mb-4">Finance Bid Details</h1>

//       {!editing ? (
//         <>
//           <div className="grid gap-4 border rounded-md p-4 bg-white shadow">
//             <Detail label="Bid ID" value={bid.id} />
//             <Detail label="Invoice ID" value={bid.invoice_id} />
//             <Detail label="Financier ID" value={bid.financier_id} />
//             <Detail label="Amount Offered" value={`₹${bid.amount_offered}`} />
//             <Detail label="Interest Rate" value={`${bid.interest_rate}%`} />
//             <Detail label="Tenor Days" value={`${bid.tenure} days`} />
//             <Detail label="Status" value={bid.status} />
//             {bid.comments && <Detail label="Notes" value={bid.comments} />}
//             {bid?.submitted_at && <Detail label="Submitted At" value={bid?.submitted_at?.split("T")[0]} />}
//             {/* <Detail label="Created At" value={new Date(bid.created_at).toLocaleString()} />
//             <Detail label="Updated At" value={new Date(bid.updated_at).toLocaleString()} /> */}
//           </div>

//           <div className="mt-6 flex gap-4">
//             <Button onClick={() => setEditing(true)}>Edit</Button>
//           </div>
//         </>
//       ) : (
//         <>
//           <div className="space-y-4 bg-white border rounded-md p-4 shadow">
//             <Input
//               type="number"
//               value={formData.amount_offered}
//               onChange={(e) => setFormData({ ...formData, amount_offered: parseFloat(e.target.value) })}
//               placeholder="Amount Offered"
//             />
//             <Input
//               type="number"
//               value={formData.interest_rate}
//               onChange={(e) => setFormData({ ...formData, interest_rate: parseFloat(e.target.value) })}
//               placeholder="Interest Rate"
//             />
//             <Input
//               type="number"
//               value={formData.tenor_days}
//               onChange={(e) => setFormData({ ...formData, tenor_days: parseInt(e.target.value) })}
//               placeholder="Tenor Days"
//             />
//             <Input
//               value={formData.notes || ''}
//               onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//               placeholder="Notes"
//             />

//             <div className="flex gap-4 mt-4">
//               <Button onClick={handleUpdate}>Save</Button>
//               <Button variant="outline" onClick={() => setEditing(false)}>
//                 Cancel
//               </Button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// function Detail({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex flex-col sm:flex-row">
//       <div className="font-medium text-gray-600 w-40">{label}</div>
//       <div className="text-gray-800">{value}</div>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FinanceBidOut, FinanceBidUpdate } from '@/schemas/finance';
import { FinanceService } from '@/services/finance.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function BidDetailPage() {
  const { bidId } = useParams();
  const router = useRouter();

  const [bid, setBid] = useState<FinanceBidOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<FinanceBidUpdate>({
    amount_offered: 0,
    interest_rate: 0,
    tenure: 0,
    advance_pct: '',
    notes: '',
    disbursement_mode: '',
    collateral_type: '',
    tx_hash: '',
    vault_wallet: '',
  });

  useEffect(() => {
    const fetchBid = async () => {
      try {
        if (typeof bidId === 'string') {
          const data = await FinanceService.getFinanceBidById(bidId);
          setBid(data);

          setFormData({
            amount_offered: data.amount_offered,
            interest_rate: data.interest_rate,
            tenure: data.tenure,
            advance_pct: data.advance_pct,
            notes: data.notes || '',
            disbursement_mode: data.disbursement_mode || '',
            collateral_type: data.collateral_type || '',
            tx_hash: data.tx_hash || '',
            vault_wallet: data.vault_wallet || '',
          });
        } else {
          throw new Error('Invalid Bid ID');
        }
      } catch (err: any) {
        setError(err?.message || 'Failed to fetch bid details');
        toast.error(err?.message || 'Failed to fetch bid details');
      } finally {
        setLoading(false);
      }
    };

    fetchBid();
  }, [bidId]);

  const handleUpdate = async () => {
    if (!bid) return;

    try {
      const updated = await FinanceService.updateFinanceBid(bid.id, formData);
      setBid(updated);
      setEditing(false);
      toast.success('Bid updated successfully');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update bid');
    }
  };

  if (loading) return <p className="text-center mt-8">Loading bid...</p>;
  if (error) return <p className="text-center text-red-600 mt-8">{error}</p>;
  if (!bid) return <p className="text-center mt-8">Bid not found.</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-4">Finance Bid Details</h1>

      {!editing ? (
        <>
          <div className="grid gap-4 border rounded-md p-4 bg-white shadow">
            <Detail label="Bid ID" value={bid.id} />
            <Detail label="Invoice ID" value={bid.invoice_id} />
            <Detail label="Financier ID" value={bid.financier_id} />
            <Detail label="Amount Offered" value={bid.amount_offered?.toString()} />
            <Detail label="Interest Rate (%)" value={bid.interest_rate?.toString()} />
            <Detail label="Tenure (Days)" value={String(bid.tenure)} />
            <Detail label="Advance Percentage" value={bid.advance_pct} />
            {/* <Detail label="Collateral Type" value={bid.collateral_type} /> */}
            {/* <Detail label="Disbursement Mode" value={bid.disbursement_mode} /> */}
            <Detail label="Expected Return" value={bid.expected_return} />
            <Detail label="Bid Type" value={bid.bid_type} />
            {/* <Detail label="Vault Wallet" value={bid.vault_wallet} /> */}
            <Detail label="Transaction Hash" value={bid.tx_hash} />
            <Detail label="Status" value={bid.status} />
            <Detail label="Notes" value={bid.notes} />
            <Detail label="Bid Expiry" value={new Date(bid.bid_expiry).toLocaleString()} />
            <Detail label="Submitted At" value={new Date(bid.submitted_at).toLocaleString()} />
            {/* <Detail label="Accepted At" value={bid.accepted_at ? new Date(bid.accepted_at).toLocaleString() : 'N/A'} />
            <Detail label="Rejected At" value={bid.rejected_at ? new Date(bid.rejected_at).toLocaleString() : 'N/A'} /> */}
          </div>

          <div className="mt-6 flex gap-4">
            <Button onClick={() => setEditing(true)}>Edit</Button>
          </div>
        </>
      ) : (
        <div className="space-y-4 bg-white border rounded-md p-4 shadow">

            <label>Amount Offered</label>
          <Input
            value={formData.amount_offered}
            onChange={(e) => setFormData({ ...formData, amount_offered: Number(e.target.value) })}
            placeholder="Amount Offered"
          />
            <label>Interest Rate</label>
          <Input
            value={formData.interest_rate}
            onChange={(e) => setFormData({ ...formData, interest_rate: Number(e.target.value) })}
            placeholder="Interest Rate"
          />
            <label>Tenure</label>

          <Input
            type="number"
            value={formData.tenure}
            onChange={(e) => setFormData({ ...formData, tenure: parseInt(e.target.value) })}
            placeholder="Tenure (Days)"
          />
            <label>Advance Pct</label>

          <Input
            value={formData.advance_pct}
            onChange={(e) => setFormData({ ...formData, advance_pct: e.target.value })}
            placeholder="Advance %"
          />
            <label>Notes</label>

          <Input
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Notes"
          />
          {/* <Input
            value={formData.disbursement_mode}
            onChange={(e) => setFormData({ ...formData, disbursement_mode: e.target.value })}
            placeholder="Disbursement Mode"
          /> */}
          {/* <Input
            value={formData.collateral_type}
            onChange={(e) => setFormData({ ...formData, collateral_type: e.target.value })}
            placeholder="Collateral Type"
          /> */}

{/* 
          <Input
            value={formData.tx_hash}
            onChange={(e) => setFormData({ ...formData, tx_hash: e.target.value })}
            placeholder="Transaction Hash"
          /> */}
          {/* <Input
            value={formData.vault_wallet}
            onChange={(e) => setFormData({ ...formData, vault_wallet: e.target.value })}
            placeholder="Vault Wallet"
          /> */}

          <div className="flex gap-4 mt-4">
            <Button onClick={handleUpdate}>Save</Button>
            <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row">
      <div className="font-medium text-gray-600 w-40">{label}</div>
      <div className="text-gray-800">{value}</div>
    </div>
  );
}
