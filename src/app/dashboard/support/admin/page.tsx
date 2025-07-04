// src/app/dashboard/support/admin/page.tsx

'use client';

import { useEffect, useState } from 'react';
import { SupportTicketOut } from '@/schemas/support';
import { SupportService } from '@/services/support.service';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader } from '@/components/Shared/Loader';
import { useRouter } from 'next/navigation';

export default function AdminSupportTicketsPage() {
  const [tickets, setTickets] = useState<SupportTicketOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const result = await SupportService.listTickets({ status_filter: 'open' });
        setTickets(result);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch tickets');
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const handleTicketClick = (ticketId: string) => {
    router.push(`/dashboard/support/${ticketId}`);
  };

  if (loading) return <Loader />;
  if (error) return <div className="text-red-600 font-semibold p-4">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Admin Ticket Triage</h1>
      {tickets.length === 0 ? (
        <p className="text-gray-500">No open tickets found.</p>
      ) : (
        <div className="grid gap-4">
          {tickets.map((ticket) => (
            <Card
              key={ticket.id}
              onClick={() => handleTicketClick(ticket.id)}
              className="p-4 hover:bg-gray-100 cursor-pointer"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-semibold">{ticket.subject}</h2>
                  <p className="text-sm text-gray-500">{ticket.description}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Category: {ticket.category} • User: {ticket.user_id}
                  </p>
                </div>
                <Badge variant="outline" className="capitalize">
                  {ticket.status}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
