'use client';

import { useEffect, useState } from 'react';
import { SupportTicketOut } from '@/schemas/support';
import { SupportService } from '@/services/support.service';
import Link from 'next/link';

export default function SupportPage() {
  const [tickets, setTickets] = useState<SupportTicketOut[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await SupportService.listTickets();
      setTickets(response);
    } catch (err: any) {
      setError(err?.message || 'Failed to load support tickets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Support Tickets</h1>
        <Link
          href="/dashboard/support/create"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          New Ticket
        </Link>
      </div>

      {loading && <p>Loading support tickets...</p>}

      {error && (
        <p className="text-red-500 font-medium mb-4">{error}</p>
      )}

      {!loading && !error && tickets.length === 0 && (
        <p className="text-gray-500">No support tickets found.</p>
      )}

      {!loading && tickets.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
            <thead className="bg-gray-100 text-left text-sm text-gray-700">
              <tr>
                <th className="px-4 py-2">Subject</th>
                <th className="px-4 py-2">Category</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Created</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="border-t border-gray-200 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 font-medium">{ticket.subject}</td>
                  <td className="px-4 py-2 capitalize">{ticket.category.replace('_', ' ')}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        ticket.status === 'open'
                          ? 'bg-yellow-100 text-yellow-800'
                          : ticket.status === 'in_progress'
                          ? 'bg-blue-100 text-blue-800'
                          : ticket.status === 'resolved'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {ticket.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-500">
                    {new Date(ticket.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-2">
                    <Link
                      href={`/dashboard/support/${ticket.id}`}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
