'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { DisputeOut, DisputeUpdate } from '@/schemas/dispute';
import { DisputeService } from '@/services/dispute.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { Loader } from '@/components/ui/Loader';

export default function DisputeDetailPage() {
  const { disputeId } = useParams();
  const [dispute, setDispute] = useState<DisputeOut | null>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset } = useForm<DisputeUpdate>();

  useEffect(() => {
    DisputeService.getDisputeById(disputeId as string)
      .then(data => {
        setDispute(data);
        reset({
          reason: data.reason,
          description: data.description,
          status: data.status,
        });
      })
      .catch(err => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [disputeId, reset]);

  const onSubmit = async (data: DisputeUpdate) => {
    try {
      const updated = await DisputeService.updateDispute(disputeId as string, data);
      setDispute(updated);
      toast.success('Dispute updated');
      setEditing(false);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader />;
  if (!dispute) return <p className="text-center">Dispute not found</p>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Dispute #{dispute.id}</h1>

      {!editing ? (
        <>
          <Detail label="Invoice ID" value={dispute.invoice_id} />
          <Detail label="User ID" value={dispute.user_id} />
          <Detail label="Reason" value={dispute.reason} />
          <Detail label="Description" value={dispute.description as string} />
          <Detail label="Status" value={dispute.status} />
          <Detail label="Created At" value={new Date(dispute.created_at).toLocaleString()} />
          <Detail label="Updated At" value={new Date(dispute.updated_at).toLocaleString()} />

          <div className="mt-6">
            <Button onClick={() => setEditing(true)}>Edit</Button>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label>Reason</label>
            <Input {...register('reason', { required: true })} />
          </div>

          <div>
            <label>Description</label>
            <Input {...register('description', { required: true })} />
          </div>

          <div>
            <label>Status</label>
            <Input {...register('status', { required: true })} />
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
    <div className="flex justify-between border-b py-2">
      <span className="font-medium">{label}</span>
      <span>{value}</span>
    </div>
  );
}
