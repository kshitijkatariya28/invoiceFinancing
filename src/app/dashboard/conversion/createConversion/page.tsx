'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { ConversionService } from '@/services/conversion.service';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'react-hot-toast';
import { ConversionCreate } from '@/schemas/conversion';

export default function CreateConversionPage() {
  const { register, handleSubmit } = useForm<ConversionCreate>();
  const router = useRouter();

  const onSubmit = async (data: any) => {
    try {
      const response = await ConversionService.createConversion(data);

      console.log("The response we are getting from create conversion is", response);
      toast.success('Conversion created successfully');
      router.push('/dashboard/conversion');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create conversion');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-4">Create Conversion</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div><label>User ID</label><Input {...register('user_id', { required: true })} /></div>
        <div><label>From Currency</label><Input {...register('from_currency', { required: true })} /></div>
        <div><label>To Currency</label><Input {...register('to_currency', { required: true })} /></div>
        <div><label>Amount</label><Input type="number" {...register('amount', { required: true })} /></div>
        <div><label>Conversion Type</label><Input {...register('conversion_type', { required: true })} /></div>
        <div><label>Conversion Rate</label><Input {...register('conversion_rate')} /></div>
        <div><label>Fee Applied</label><Input {...register('fee_applied')} /></div>
        <div><label>Status</label><Input defaultValue="Pending" {...register('status')} /></div>
        <div><label>Tx Reference ID</label><Input {...register('tx_reference_id')} /></div>
        <div><label>Initiated By</label><Input {...register('initiated_by')} /></div>
        <div><label>Notes</label><Input {...register('notes')} /></div>

        <Button type="submit">Create Conversion</Button>
      </form>
    </div>
  );
}
