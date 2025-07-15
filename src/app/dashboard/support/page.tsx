'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SupportTicketOut } from '@/schemas/support';
import { SupportService } from '@/services/support.service';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

export default function SupportTicketListPage() {
  const [tickets, setTickets] = useState<SupportTicketOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTickets() {
      try {
        const data = await SupportService.listTickets();

        console.log("the response we are getting from list tickets is", data);
        setTickets(data);
      } catch (err: any) {
        console.error(err);
        toast.error('Failed to load tickets');
        setError('Failed to load tickets');
      } finally {
        setLoading(false);
      }
    }

    fetchTickets();
  }, []);

  if (loading) return <Loader />;
  if (error) return <p className="p-6 text-red-600 text-center">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Support Tickets</h1>
        <Link href="/dashboard/support/createTicket">
          <Button>+ New Ticket</Button>
        </Link>
      </div>

      {tickets.length === 0 ? (
        <p>No support tickets found.</p>
      ) : (
        <ul className="space-y-4">
          {tickets.map(t => (
            <li key={t.id}>
              <Link href={`/dashboard/support/${t.id}`} className="block border p-4 rounded hover:shadow-md">
                <strong>{t.category}</strong> — {t.status} — {new Date(t.created_at).toLocaleString()}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
