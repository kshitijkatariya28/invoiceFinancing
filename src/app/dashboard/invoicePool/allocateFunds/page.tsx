'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { InvoicePoolService, AllocateFundsInput } from '@/services/invoicePool.service';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'react-hot-toast';

export default function AllocateFundsPage() {
  const router = useRouter();
  const { register, handleSubmit } = useForm<AllocateFundsInput>();

  const onSubmit = async (data: AllocateFundsInput) => {
    try {
      const res = await InvoicePoolService.allocateFunds(data);
      toast.success(`Funds allocated: ${res.tx_hash}`);
      router.back();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Allocate Funds</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div><label>Invoice ID</label><Input {...register('invoice_id', { required: true })} /></div>
        <div><label>Borrower ID</label><Input {...register('borrower', { required: true })} /></div>
        <div><label>Amount</label><Input type="number" {...register('amount', { required: true })} /></div>
        <div><label>Rate per Second</label><Input type="number" {...register('rate_per_second', { required: true })} /></div>
        <div><label>Duration (seconds)</label><Input type="number" {...register('duration', { required: true })} /></div>
        <Button type="submit">Allocate</Button>
      </form>
    </div>
  );
}
