'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { SupportService } from '@/services/support.service';
import { SupportTicketOut, SupportTicketUpdate } from '@/schemas/support';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function SupportTicketDetailPage() {
  // const { ticketId } = useParams();

  const params = useParams();

  const ticketId = params!.ticketId;

  const router = useRouter();
  const [ticket, setTicket] = useState<SupportTicketOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<SupportTicketUpdate>({});

  useEffect(() => {
    async function fetchTicket() {
      try {
        const data = await SupportService.getTicket(ticketId as string);
        setTicket(data);
        setFormData({
          // description: data.description,
          priority: data.priority as any,
          status: data.status as any,
          resolution_notes: data.resolution_notes,
          assigned_to: data?.assigned_to
        });
      } catch (err: any) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchTicket();
  }, [ticketId]);

  const handleUpdate = async () => {
    if (!ticket) return;
    try {
      const updated = await SupportService.updateTicket(ticket.id, formData);
      setTicket(updated);
      setEditing(false);
      toast.success('Ticket updated');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    if (!ticket || !confirm('Delete this ticket?')) return;
    try {
      const response = await SupportService.deleteTicket(ticket.id);
      console.log("The response we are getting from deleting ticket is", response)
      toast.success('Ticket deleted');
      router.push('/dashboard/support');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (!ticket) return <p className="p-6">Ticket not found</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Ticket Details</h1>

      {!editing ? (
        <div className="space-y-2 mb-6">
          <Detail label="Category" value={ticket.category} />
          <Detail label="Description" value={ticket.description} />
          <Detail label="Priority" value={ticket.priority} />
          <Detail label="Assigned To" value={ticket.assigned_to || '—'} />
          <Detail label="Status" value={ticket.status} />
          {ticket.resolution_notes && <Detail label="Resolution" value={ticket.resolution_notes} />}
          <Detail label="Created At" value={new Date(ticket.created_at).toLocaleString()} />
          <Detail label="Updated At" value={new Date(ticket.updated_at!).toLocaleString()} />

          <div className="flex gap-4 mt-4">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* <div>
            <label>Description</label>
            <Input
              value={formData.description ?? ''}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div> */}
          <div>
            <label>Priority</label>
            <select
              value={formData.priority}
              onChange={e => setFormData({ ...formData, priority: e.target.value as any })}
              className="select select-bordered w-full"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div>
            <label>Status</label>
            <select
              value={formData.status}
              onChange={e => setFormData({ ...formData, status: e.target.value as any })}
              className="select select-bordered w-full"
            >
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
              <option value="InProgress">InProgress</option>
            </select>
          </div>
          <div>
            <label>Assigned To</label>
            <Input
              value={formData.assigned_to ?? ''}
              onChange={e => setFormData({ ...formData, assigned_to: e.target.value })}
            />
          </div>
          <div>
            <label>Resolution Notes</label>
            <Input
              value={formData.resolution_notes ?? ''}
              onChange={e => setFormData({ ...formData, resolution_notes: e.target.value })}
            />
          </div>

          <div className="flex gap-4 mt-4">
            <Button onClick={handleUpdate}>Save</Button>
            <Button variant="outline" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between border-b py-2 text-sm">
      <span className="font-semibold">{label}:</span>
      <span>{value ?? '—'}</span>
    </div>
  );
}
