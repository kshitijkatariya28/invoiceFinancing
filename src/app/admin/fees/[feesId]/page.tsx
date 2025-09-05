'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { PlatformFeeOut, PlatformFeeUpdate } from '@/schemas/fee';
import { FeeService } from '@/services/fee.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

type Form = {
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

export default function FeeDetailPage() {
  const params = useParams();
  const feesId = params!.feesId as string
  const router = useRouter();

  const [fee, setFee] = useState<PlatformFeeOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const { register, handleSubmit, reset, control } = useForm<Form>();

  useEffect(() => {
    if (!feesId) return;

    const fetchData = async() => {

      try {

        setLoading(true);

        const data = await FeeService.getPlatformFeeById(feesId);

        console.log("The response we are gettin from plaform fees is", data);

        setFee(data);

        reset({
          fee_type: data.fee_type,
          percentage: data.percentage.toString(),
          flat_amount: data.flat_amount?.toString() || '',
          currency: data.currency,
          scope: data.scope,
          applied_on: data.applied_on,
          min_amount: data.min_amount?.toString() || '',
          max_amount: data.max_amount?.toString() || '',
          condition_json: data.condition_json || '',
          effective_from: data.effective_from,
          effective_to: data.effective_to || '',
          priority: data.priority.toString(),
          remarks: data.remarks || '',
          is_active: data.is_active
        });
        
      } catch (error: any) {

        console.log(error);

        toast?.error(error?.message)
        
      }finally{

        setLoading(false);

      }

    }

    fetchData();


  }, [feesId, reset]);

  const onSave = async (data: Form) => {
    if (!feesId) return;
    const payload: PlatformFeeUpdate = {
      fee_type: data.fee_type,
      percentage: parseFloat(data.percentage),
      flat_amount: data.flat_amount ? parseFloat(data.flat_amount) : undefined,
      currency: data.currency,
    //   scope: data.scope,
      applied_on: data.applied_on,
      min_amount: data.min_amount ? parseFloat(data.min_amount) : undefined,
      max_amount: data.max_amount ? parseFloat(data.max_amount) : undefined,
      // condition_json: data.condition_json || undefined,
      is_active: data.is_active,
      effective_from: data.effective_from,
      effective_to: data.effective_to || undefined,
      priority: parseInt(data.priority, 10),
      remarks: data.remarks || undefined,
    };
    try {
      const updated = await FeeService.updatePlatformFee(feesId, payload);
      setFee(updated);
      toast.success('Fee updated');
      setEditing(false);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const onDeactivate = async () => {
    if (!feesId) return;
    try {
      const updated = await FeeService.deactivatePlatformFee(feesId);
      setFee(updated);
      toast.success('Fee deactivated');
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  if (loading) return <Loader />;
  if (!fee) return <p className="text-center text-red-600">Fee not found.</p>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className='flex justify-between'>
      <h1 className="text-2xl font-bold mb-6">Platform Fee Details</h1>
      <Link href={`/admin/fees/onChain`}>
          <h1 className="text-2xl font-bold mb-6">On Chain Details</h1>
      
      </Link>

      </div>

      {!editing ? (
        <>
          <Detail label="Role" value={fee.role} />
          <Detail label="Fee Type" value={fee.fee_type} />
          <Detail label="Percentage" value={`${fee.percentage}%`} />
          <Detail label="Flat Amount" value={`${fee.flat_amount ?? 0}`} />
          <Detail label="Currency" value={fee.currency} />
          <Detail label="Scope" value={fee.scope} />
          <Detail label="Applied On" value={fee.applied_on} />
          <Detail label="Min Amount" value={`${fee.min_amount ?? ''}`} />
          <Detail label="Max Amount" value={`${fee.max_amount ?? ''}`} />
          {/* <Detail label="Condition JSON" value={fee.condition_json || '-'} /> */}
          <Detail label="Effective From" value={fee.effective_from} />
          <Detail label="Effective To" value={fee.effective_to || '-'} />
          <Detail label="Priority" value={fee.priority.toString()} />
          <Detail label="Remarks" value={fee.remarks || '-'} />
          <Detail label="Active" value={fee.is_active ? 'Yes' : 'No'} />
          <Detail label="Created By" value={fee.created_by} />
          <Detail label="Created At" value={new Date(fee.created_at).toLocaleString()} />
          <Detail label="Updated At" value={new Date(fee.updated_at).toLocaleString()} />

          <div className="flex gap-4 mt-6">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="destructive" onClick={onDeactivate}>Deactivate</Button>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit(onSave)} className="space-y-4">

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
            {/* <div>

                <label>Scope</label>
                <Input {...register('scope', { required: true })} />

            </div> */}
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
            {/* <div>

                <label>Condition JSON</label>
                <Input  {...register('condition_json')} />


            </div> */}
            <div>

                <label>Effective From</label>
                <Input type="date" {...register('effective_from', { required: true })} />


            </div>
            <div>

                <label>Effective To</label>
                <Input type="date" {...register('effective_to')} />


            </div>
            <div>

                <label>Priority</label>
                <Input type="number" {...register('priority', { required: true })} />


            </div>
            <div>

                <label>Remarks</label>
                <Input {...register('remarks')} />


            </div>

         {/* <label>Status</label>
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
  /> */}

          <div className="flex gap-4">
            <Button type="submit">Save</Button>
            <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </form>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1 border-b">
      <span className="font-medium">{label}</span>
      <span>{value}</span>
    </div>
  );
}
