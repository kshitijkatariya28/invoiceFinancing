'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { ConversionService } from '@/services/conversion.service';
import { ConversionOut, ConversionUpdate } from '@/schemas/conversion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'react-hot-toast';

export default function ConversionDetailPage() {
  // const { conversionId } = useParams();

      const params = useParams();
  const conversionId = params!.conversionId;
  const router = useRouter();

  const [conversion, setConversion] = useState<ConversionOut | null>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset } = useForm<ConversionUpdate>();

  useEffect(() => {
    async function fetchConversion() {
      if (typeof conversionId === 'string') {
        try {
          const res = await ConversionService.getConversion(conversionId);
          console.log("The conversion details are", res)
          if (res) {
            setConversion(res);
            reset(res);
          }
        } catch (err: any) {
          toast.error(err.message || 'Failed to fetch conversion');
        } finally {
          setLoading(false);
        }
      }
    }

    fetchConversion();
  }, [conversionId, reset]);

  const onSubmit = async (data: ConversionUpdate) => {
    if (!conversion) return;
    try {
      const updated = await ConversionService.updateConversion(conversion.id, data);
      setConversion(updated);
      setEditing(false);
      toast.success('Conversion updated');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update conversion');
    }
  };

  const onProcess = async () => {
    if (!conversion) return;
    try {
      const processed = await ConversionService.processConversion(conversion.id);
      setConversion(processed);
      toast.success('Conversion processed');
    } catch (err: any) {
      toast.error(err.message || 'Failed to process conversion');
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (!conversion) return <p className="p-6">Conversion not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Conversion Details</h1>

      {!editing ? (
        <div className="space-y-2">
          <Detail label="User ID" value={conversion.user_id} />
          <Detail label="From Currency" value={conversion.from_currency} />
          <Detail label="To Currency" value={conversion.to_currency} />
          <Detail label="Amount" value={conversion.amount} />
          <Detail label="Conversion Type" value={conversion.conversion_type} />
          <Detail label="Conversion Rate" value={conversion.conversion_rate} />
          <Detail label="Fee Applied" value={conversion.fee_applied} />
          <Detail label="Status" value={conversion.status} />
          <Detail label="Tx Reference ID" value={conversion.tx_reference_id} />
          <Detail label="Initiated By" value={conversion.initiated_by} />
          <Detail label="Notes" value={conversion.notes} />
          <Detail label="Created At" value={conversion.created_at} />
          <Detail label="Completed At" value={conversion.completed_at || '-'} />
          <div className="flex gap-4 mt-4">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="default" onClick={onProcess}>Process Conversion</Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* <div>
            <label>From Currency</label>
            <Input {...register('from_currency')} />
          </div>
          <div>
            <label>To Currency</label>
            <Input {...register('to_currency')} />
          </div>
          <div>
            <label>Amount</label>
            <Input type="number" {...register('amount')} />
          </div> */}
          <div>
            <label>Conversion Type</label>
            <Input {...register('conversion_type')} />
          </div>
          <div>
            <label>Conversion Rate</label>
            <Input {...register('conversion_rate')} />
          </div>
          <div>
            <label>Fee Applied</label>
            <Input {...register('fee_applied')} />
          </div>
          <div>
            <label>Status</label>
            <Input {...register('status')} />
          </div>
          <div>
            <label>Tx Reference ID</label>
            <Input {...register('tx_reference_id')} />
          </div>
          <div>
            <label>Initiated By</label>
            <Input {...register('initiated_by')} />
          </div>
          <div>
            <label>Notes</label>
            <Input {...register('notes')} />
          </div>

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
    <div className="flex justify-between text-sm">
      <span className="font-semibold">{label}:</span>
      <span>{value}</span>
    </div>
  );
}

