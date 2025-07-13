'use client';

import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { PlatformFeeCreate } from '@/schemas/fee';
import { FeeService } from '@/services/fee.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

type Form = {
  role: string;
  fee_type: string;
  percentage: string;
  flat_amount: string;
  currency: string;
  scope: string;
  applied_on: string;
  min_amount: string;
  max_amount: string;
  condition_json: string;
  effective_from: string;
  effective_to: string;
  priority: string;
  remarks: string;
  is_active: boolean;
};

export default function CreateFeePage() {
  const router = useRouter();
  const { register, handleSubmit, control } = useForm<PlatformFeeCreate>({
    defaultValues: { is_active: true }
  });

  const onSubmit = async (data: PlatformFeeCreate) => {
    try {
      const payload: PlatformFeeCreate = {
        role: data.role,
        fee_type: data.fee_type,
        percentage: parseFloat(data.percentage?.toString()),
        flat_amount: data.flat_amount ? parseFloat(data.flat_amount?.toString()) : undefined,
        currency: data.currency,
        scope: data.scope,
        applied_on: data.applied_on,
        min_amount: data.min_amount ? parseFloat(data.min_amount?.toString()) : undefined,
        max_amount: data.max_amount ? parseFloat(data.max_amount?.toString()) : undefined,
        condition_json: data.condition_json || undefined,
        is_active: data.is_active,
        effective_from: data.effective_from,
        effective_to: data.effective_to || undefined,
        priority: parseInt(data.priority?.toString(), 10),
        remarks: data.remarks || undefined,
      };
      await FeeService.createPlatformFee(payload);
      toast.success('Platform fee created');
      router.push('/admin/fees');
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create New Platform Fee</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div>

            <label>Role</label>
            <Input {...register('role', { required: true })} />

        </div>

        <div>
            <label>Fee Type</label>
        <Input {...register('fee_type', { required: true })} />

        </div>

        <div>
            <label>Percentage</label>
        <Input type="number" step="0.01" {...register('percentage', { required: true })} />

        </div>

        <div>

        <label>Flat Amount</label>
        <Input type="number" step="0.01" {...register('flat_amount')} />

        </div>

        <div>

        <label>Currency</label>
        <Input {...register('currency', { required: true })} />

        </div>

        <div>

        <label>Scope</label>
        <Input {...register('scope', { required: true })} />

        </div>

        <div>

        <label>Applied On</label>
        <Input {...register('applied_on', { required: true })} />

        </div>

        <div>

            <label>Min Amount</label>
            <Input type="number" step="0.01" {...register('min_amount')} />

        </div>
        <div>

            <label>Max Amount</label>
            <Input type="number" step="0.01" {...register('max_amount')} />

        </div>
        <div>

            <label>Condition JSON</label>
            <Input {...register('condition_json')} />

        </div>
        <div>

            <label>Effective From</label>
            <Input type="date" {...register('effective_from', { required: true })} />

        </div>
        <div>

            <label>Effective To</label>
            <Input type="date" {...register('effective_to', { required: true })} />

        </div>
        <div>

            <label>Priority</label>
            <Input type="number" {...register('priority', { required: true })} />

        </div>
        <div>

            <label>Remarks</label>

            <Input {...register('remarks')} />

        </div>


        {/* <div className="flex items-center">
          <input type="checkbox" {...register('is_active')} className="mr-2" /> Active
        </div> */}

        <div>
  <label>Status</label>
  <Controller
    name="is_active"
    control={control}
    defaultValue={true}
    render={({ field }) => (
      <select
        {...field}
        className="w-full border rounded px-3 py-2"
        onChange={(e) => field.onChange(e.target.value === 'true')}
        value={field.value ? 'true' : 'false'}
      >
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>
    )}
  />
</div>
        <Button type="submit">Create Fee</Button>
      </form>
    </div>
  );
}
