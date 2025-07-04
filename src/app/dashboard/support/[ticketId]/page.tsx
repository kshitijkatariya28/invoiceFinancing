'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { SupportService } from '@/services/support.service';
import { SupportTicketOut, SupportTicketUpdate } from '@/schemas/support';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import toast from 'react-hot-toast';

const UpdateTicketSchema = z.object({
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']),
  resolution_notes: z.string().optional(),
  assigned_to: z.string().optional(),
});

type UpdateTicketType = z.infer<typeof UpdateTicketSchema>;

export default function TicketDetailPage() {
  const { ticketId } = useParams() as { ticketId: string };

  const [ticket, setTicket] = useState<SupportTicketOut | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateTicketType>({
    resolver: zodResolver(UpdateTicketSchema),
  });

  const fetchTicket = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await SupportService.getTicket(ticketId);
      setTicket(response);
      reset({
        status: response.status as UpdateTicketType['status'],
        resolution_notes: response.resolution_notes || '',
        assigned_to: response.assigned_to || '',
      });
    } catch (err: any) {
      setError(err?.message || 'Failed to load ticket');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, [ticketId]);

  const onSubmit = async (values: UpdateTicketType) => {
    setUpdating(true);
    try {
      const updated = await SupportService.updateTicket(ticketId, values as SupportTicketUpdate);
      toast.success('Ticket updated successfully');
      setTicket(updated);
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update ticket');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link href="/dashboard/support" className="text-blue-600 text-sm hover:underline mb-4 block">
        ← Back to Tickets
      </Link>

      <h1 className="text-2xl font-semibold mb-2">Ticket Details</h1>

      {loading && <p>Loading ticket...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {ticket && (
        <div className="bg-white shadow rounded-lg p-6 space-y-4 border border-gray-100">
          <div>
            <strong>Subject:</strong> {ticket.subject}
          </div>
          <div>
            <strong>Category:</strong> {ticket.category.replace('_', ' ')}
          </div>
          <div>
            <strong>Description:</strong>
            <p className="text-gray-700">{ticket.description}</p>
          </div>
          <div>
            <strong>Status:</strong>{' '}
            <span
              className={`text-sm px-2 py-1 rounded-full font-semibold ${
                ticket.status === 'open'
                  ? 'bg-yellow-100 text-yellow-800'
                  : ticket.status === 'in_progress'
                  ? 'bg-blue-100 text-blue-800'
                  : ticket.status === 'resolved'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              {ticket.status}
            </span>
          </div>
          {ticket.resolution_notes && (
            <div>
              <strong>Resolution Notes:</strong>
              <p className="text-gray-700">{ticket.resolution_notes}</p>
            </div>
          )}
          {ticket.assigned_to && (
            <div>
              <strong>Assigned To:</strong> {ticket.assigned_to}
            </div>
          )}
        </div>
      )}

      {/* Update form */}
      {ticket && (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
          <h2 className="text-lg font-medium">Update Ticket</h2>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Status</label>
            <select
              {...register('status')}
              className="w-full border rounded px-3 py-2"
              defaultValue={ticket.status}
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
            {errors.status && (
              <p className="text-sm text-red-600">{errors.status.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Resolution Notes</label>
            <textarea
              {...register('resolution_notes')}
              rows={4}
              className="w-full border rounded px-3 py-2"
              placeholder="Enter resolution notes if applicable"
            />
            {errors.resolution_notes && (
              <p className="text-sm text-red-600">{errors.resolution_notes.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Assigned To (User ID or Email)</label>
            <input
              {...register('assigned_to')}
              type="text"
              className="w-full border rounded px-3 py-2"
              placeholder="admin@example.com"
            />
            {errors.assigned_to && (
              <p className="text-sm text-red-600">{errors.assigned_to.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={updating}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {updating ? 'Updating...' : 'Update Ticket'}
          </button>
        </form>
      )}
    </div>
  );
}

