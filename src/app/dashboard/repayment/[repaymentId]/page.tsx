// 'use client';

// import { useEffect, useState } from 'react';
// import { useParams, useRouter } from 'next/navigation';
// import { RepaymentService } from '@/services/repayment.service';
// import { RepaymentOut, RepaymentUpdate } from '@/schemas/repayment';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';
// import { toast } from 'react-hot-toast';

// export default function RepaymentDetailPage() {
//   const { repaymentId } = useParams();
//   const router = useRouter();

//   const [repayment, setRepayment] = useState<RepaymentOut | null>(null);
//   const [editing, setEditing] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [formData, setFormData] = useState<Partial<RepaymentUpdate>>({});

//   useEffect(() => {
//     const fetch = async () => {
//       try {
//         if (typeof repaymentId === 'string') {
//           const data = await RepaymentService.getRepayment(repaymentId);
//           console.log("responsefromepay,enis",data);
//           setRepayment(data);
//           setFormData({
//             amount: data.amount,
//             paid_at: data.paid_at,
//             method: data.method || '',
//             reference_note: data.reference_note || '',
//           });
//         }
//       } catch (err: any) {
//         toast.error(err.message || 'Failed to fetch repayment');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetch();
//   }, [repaymentId]);

//   const handleUpdate = async () => {
//     if (!repayment) return;

//     try {
//       const updated = await RepaymentService.updateRepayment(repayment.id, formData);
//       setRepayment(updated);
//       toast.success('Repayment updated');
//       setEditing(false);
//     } catch (err: any) {
//       toast.error(err.message || 'Update failed');
//     }
//   };

//   const handleDelete = async () => {
//     if (!repayment) return;
//     if (!confirm('Are you sure you want to delete this repayment?')) return;

//     try {
//       await RepaymentService.deleteRepayment(repayment.id);
//       toast.success('Repayment deleted');
//       router.push('/admin/repayment');
//     } catch (err: any) {
//       toast.error(err.message || 'Delete failed');
//     }
//   };

//   if (loading) return <p className="p-6">Loading...</p>;
//   if (!repayment) return <p className="p-6">Repayment not found.</p>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">Repayment Details</h1>

//       {!editing ? (
//         <div className="space-y-2">
//           <Detail label="Invoice ID" value={repayment.invoice_id} />
//           <Detail label="Payer ID" value={repayment.payer_id} />
//           <Detail label="Amount" value={`${repayment.amount} ${repayment.currency}`} />
//           <Detail label="Paid At" value={new Date(repayment.paid_at).toLocaleString()} />
//           <Detail label="Method" value={repayment.method || 'N/A'} />
//           <Detail label="Reference Note" value={repayment.reference_note || 'N/A'} />
//           <div className="flex gap-4 mt-6">
//             <Button onClick={() => setEditing(true)}>Edit</Button>
//             <Button variant="destructive" onClick={handleDelete}>Delete</Button>
//           </div>
//         </div>
//       ) : (
//         <div className="space-y-4">
//           <Input
//             placeholder="Amount"
//             type="number"
//             value={formData.amount ?? ''}
//             onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
//           />
//           <Input
//             placeholder="Paid At"
//             type="datetime-local"
//             value={formData.paid_at?.slice(0, 16) || ''}
//             onChange={(e) => setFormData({ ...formData, paid_at: e.target.value })}
//           />
//           <Input
//             placeholder="Method"
//             value={formData.method ?? ''}
//             onChange={(e) => setFormData({ ...formData, method: e.target.value })}
//           />
//           <Input
//             placeholder="Reference Note"
//             value={formData.reference_note ?? ''}
//             onChange={(e) => setFormData({ ...formData, reference_note: e.target.value })}
//           />
//           <div className="flex gap-4">
//             <Button onClick={handleUpdate}>Save</Button>
//             <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function Detail({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex justify-between text-sm">
//       <span className="font-semibold">{label}:</span>
//       <span>{value}</span>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { RepaymentService } from '@/services/repayment.service';
import { RepaymentOut, RepaymentUpdate } from '@/schemas/repayment';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function RepaymentDetailPage() {
  const { repaymentId } = useParams();
  const router = useRouter();

  const [repayment, setRepayment] = useState<RepaymentOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    async function fetchRepayment() {
      try {
        if (typeof repaymentId === 'string') {
          const data = await RepaymentService.getRepayment(repaymentId);
          console.log("The response getting from getRepayment from id", data);
          setRepayment(data);
          setFormData({
            converted_amount: Number(data.converted_amount),
            created_at: data.timestamp,
            payer_id: data.payer_id,
            // payment_mode: data.payment_mode,
            remarks: data.remarks,
            converted_currency: data.converted_currency,
            tx_hash: data.tx_hash || '',
            status: data.status || '',
          });
        }
      } catch (err: any) {
        toast.error(err.message || 'Failed to fetch repayment');
      } finally {
        setLoading(false);
      }
    }
    fetchRepayment();
  }, [repaymentId]);

  const handleUpdate = async () => {
    if (!repayment) return;
    try {
      const updated = await RepaymentService.updateRepayment(repayment.id, formData);
      setRepayment(updated);
      setEditing(false);
      toast.success('Repayment updated');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update');
    }
  };

  const handleDelete = async () => {
    if (!repayment) return;
    if (!confirm('Are you sure you want to delete this repayment?')) return;

    try {
      await RepaymentService.deleteRepayment(repayment.id);
      toast.success('Deleted');
      router.push('/dashboard/repayment');
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete');
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (!repayment) return <p className="p-6">Repayment not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Repayment Details</h1>

      {!editing ? (
        <div className="space-y-2 mb-6">
          <Detail label="ID" value={repayment.id} />
          <Detail label="Invoice ID" value={repayment.invoice_id} />
          <Detail label="Payer ID" value={repayment.payer_id} />
          <Detail label="Amount" value={repayment?.amount?.toString() as string ?? repayment?.converted_amount?.toString() as string} />
          <Detail label="Currency" value={repayment.currency as string ?? repayment.converted_currency as string} />
          <Detail label="Created At" value={repayment.timestamp?.split("T")[0] as string} />
          {/* <Detail label="Method" value={repayment.payment_mode || '—'} /> */}
          <Detail label="Remarks" value={repayment.remarks} />
          <Detail label="Status" value={(repayment as any).status || '—'} />
          <Detail label="Tx Hash" value={(repayment as any).tx_hash || '—'} />

          <div className="flex gap-4 mt-6">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <label>Amount</label>
          <Input
            value={formData.converted_amount?.toString() || ''}
            onChange={(e) => setFormData({ ...formData, converted_amount: parseFloat(e.target.value) })}
            placeholder="Amount"
          />
          <label>Currency</label>

          <Input
            value={formData.converted_currency || ''}
            onChange={(e) => setFormData({ ...formData, converted_currency: e.target.value })}
            placeholder="Currency"
          />
          <label>Payer Id</label>

          <Input
            value={formData.payer_id || ''}
            onChange={(e) => setFormData({ ...formData, created_at: e.target.value })}
            placeholder="Payer Id"
          />
          {/* <label>Method</label>

          <Input
            value={formData.payment_mode || ''}
            onChange={(e) => setFormData({ ...formData, payment_mode: e.target.value })}
            placeholder="Payment Method"
          /> */}
          <label>Remarks</label>

          <Input
            value={formData.remarks || ''}
            onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
            placeholder="Remarks"
          />
          {/* <Input
            value={formData.tx_hash || ''}
            onChange={(e) => setFormData({ ...formData, tx_hash: e.target.value })}
            placeholder="Tx Hash"
          /> */}

          <label>Status</label>

          <Input
            value={formData.status || ''}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            placeholder="Status"
          />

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
    <div className="flex justify-between text-sm">
      <span className="font-semibold">{label}:</span>
      <span>{value}</span>
    </div>
  );
}
