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
import Link from 'next/link';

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
        console.log("The dispute we are getting is", data)
        reset({
          resolution_note: data.resolution_note,
          resolved_by: data.resolved_by,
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
      <Link href={`/dashboard/disputes/${dispute.id}/onChain`}>

        <h1 className="text-2xl font-bold mb-4">Dispute #{dispute.id}</h1>
      </Link>

      {!editing ? (
        <>
          <Detail label="Invoice ID" value={dispute.invoice_id} />
          <Detail label="Raised By ID" value={dispute.raised_by} />
          <Detail label="Against Party" value={dispute.against_party} />
          <Detail label="Reason" value={dispute.reason} />
          {dispute.resolution_note && <Detail label="Resolution Note" value={dispute.resolution_note as string} />}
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
            <label>Resolved By</label>
            <Input {...register('resolved_by', { required: true })} />
          </div>

          <div>
            <label>Resolution Note</label>
            <Input {...register('resolution_note', { required: true })} />
          </div>

          {/* <div>
            <label>Status</label>
            <Input {...register('status', { required: true })} />
          </div> */}

          <div>
            <label>Status</label>
            <select {...register('status', { required: true })}>
              <option value="Pending">Pending</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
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
