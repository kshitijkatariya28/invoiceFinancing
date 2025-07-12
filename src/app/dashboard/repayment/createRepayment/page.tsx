// 'use client';

// import { useState } from 'react';
// import { RepaymentCreate } from '@/schemas/repayment';
// import { RepaymentService } from '@/services/repayment.service';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';
// import { toast } from 'react-hot-toast';
// import { useRouter } from 'next/navigation';

// export default function CreateRepaymentPage() {
//   const router = useRouter();

//   const [formData, setFormData] = useState<RepaymentCreate>({
//     invoice_id: '',
//     payer_id: '',
//     amount: 0,
//     currency: '',
//     paid_at: '',
//     method: '',
//     reference_note: '',
//   });

//   const handleSubmit = async () => {
//     try {
//       const created = await RepaymentService.createRepayment(formData);
        
//         console.log("Responsefromcreaedis",created);
        
//       toast.success('Repayment created');
//       router.push(`/admin/repayment/${created.id}`);
//     } catch (err: any) {
//       toast.error(err.message || 'Failed to create repayment');
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-6 space-y-4">
//       <h1 className="text-2xl font-bold mb-4">Create Repayment</h1>

//       <Input
//         placeholder="Invoice ID"
//         value={formData.invoice_id}
//         onChange={(e) => setFormData({ ...formData, invoice_id: e.target.value })}
//       />
//       <Input
//         placeholder="Payer ID"
//         value={formData.payer_id}
//         onChange={(e) => setFormData({ ...formData, payer_id: e.target.value })}
//       />
//       <Input
//         placeholder="Amount"
//         type="number"
//         value={formData.amount}
//         onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
//       />
//       <Input
//         placeholder="Currency"
//         value={formData.currency}
//         onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
//       />
//       <Input
//         placeholder="Paid At"
//         type="datetime-local"
//         value={formData.paid_at}
//         onChange={(e) => setFormData({ ...formData, paid_at: e.target.value })}
//       />
//       <Input
//         placeholder="Method"
//         value={formData.method}
//         onChange={(e) => setFormData({ ...formData, method: e.target.value })}
//       />
//       <Input
//         placeholder="Reference Note"
//         value={formData.reference_note}
//         onChange={(e) => setFormData({ ...formData, reference_note: e.target.value })}
//       />

//       <Button onClick={handleSubmit}>Create Repayment</Button>
//     </div>
//   );
// }


'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { RepaymentService } from '@/services/repayment.service';
import { toast } from 'react-hot-toast';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { RepaymentCreate } from '@/schemas/repayment';

// interface CreateRepaymentForm {
//   invoice_id: string;
//   payer_id: string;
//   amount: string;
//   currency: string;
//   timestamp: string;
//   payment_mode?: string;
//   remarks?: string;
//   tx_hash?: string;
//   status?: string;
//   confirmation_ts?: string;
//   confirmed_by?: string;
//   converted_amount?: string;
//   converted_currency?: string;
//   disbursed_to?: string;
//   fee_deducted?: string;
//   fx_conversion_rate?: string;
//   net_amount?: string;
// }

export default function CreateRepaymentPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RepaymentCreate>();

  const onSubmit = async (data: RepaymentCreate) => {
    try {
      await RepaymentService.createRepayment({
        invoice_id: data.invoice_id,
        // payer_id: data.payer_id,
        amount: parseFloat(data?.amount?.toString()),
        currency: data.currency,
        timestamp: data.timestamp,
        method: data.payment_mode,
        reference_note: data.remarks,
        tx_hash: data.tx_hash,
        status: data.status,
        confirmation_ts: data.confirmation_ts,
        confirmed_by: data.confirmed_by,
        converted_amount: data.converted_amount,
        converted_currency: data.converted_currency,
        disbursed_to: data.disbursed_to,
        fee_deducted: data.fee_deducted,
        fx_conversion_rate: data.fx_conversion_rate,
        net_amount: data.net_amount,
      });

      toast.success('Repayment created successfully');
      router.push('/admin/repayment');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create repayment');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create Repayment</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div>
          <label>Invoice ID</label>
          <Input {...register('invoice_id', { required: true })} />
        </div>
{/* 
        <div>
          <label>Payer ID</label>
          <Input {...register('payer_id', { required: true })} />
        </div> */}

        <div>
          <label>Amount</label>
          <Input type="number" {...register('amount', { required: true })} />
        </div>

        <div>
          <label>Currency</label>
          <Input {...register('currency', { required: true })} />
        </div>

        <div className='w-full'>
          <label>Timestamp</label>
          <Input type="date" {...register('timestamp', { required: true })} />
        </div>

        <div>
          <label>Payment Mode</label>
          <Input {...register('payment_mode')} />
        </div>

        <div>
          <label>Remarks</label>
          <Input {...register('remarks')} />
        </div>

        <div>
          <label>Transaction Hash</label>
          <Input {...register('tx_hash')} />
        </div>

        <div>
          <label>Status</label>
          <Input defaultValue="" {...register('status')} />
        </div>

        <div>
          <label>Confirmation Timestamp</label>
          <Input type="date" {...register('confirmation_ts')} />
        </div>

        <div>
          <label>Confirmed By</label>
          <Input {...register('confirmed_by')} />
        </div>

        <div>
          <label>Converted Amount</label>
          <Input {...register('converted_amount')} />
        </div>

        <div>
          <label>Converted Currency</label>
          <Input {...register('converted_currency')} />
        </div>

        <div>
          <label>Disbursed To</label>
          <Input {...register('disbursed_to')} />
        </div>

        <div>
          <label>Fee Deducted</label>
          <Input {...register('fee_deducted')} />
        </div>

        <div>
          <label>FX Conversion Rate</label>
          <Input {...register('fx_conversion_rate')} />
        </div>

        <div>
          <label>Net Amount</label>
          <Input {...register('net_amount')} />
        </div>

        <div className="pt-4">
          <Button type="submit">Create Repayment</Button>
        </div>
      </form>
    </div>
  );
}
