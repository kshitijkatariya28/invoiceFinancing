'use client';

import { useEffect, useState } from 'react';
import { WebhookService } from '@/services/webhook.service';
import { WebhookEventOut } from '@/schemas/webhook';
import { AlertTriangle, Loader2 } from 'lucide-react';

export default function AdminWebhookPage() {
  const [webhooks, setWebhooks] = useState<WebhookEventOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWebhooks = async () => {
      try {
        const data = await WebhookService.getAllWebhookEvents();
        setWebhooks(data);
      } catch (err: any) {
        console.error('[AdminWebhookPage] Failed to fetch webhooks:', err);
        setError(err?.message || 'Failed to fetch webhook events');
      } finally {
        setLoading(false);
      }
    };

    fetchWebhooks();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold mb-4">Webhook Events</h1>

      {loading && (
        <div className="flex items-center text-gray-500">
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          Loading webhook events...
        </div>
      )}

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5" />
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="overflow-x-auto border rounded shadow-sm">
          <table className="min-w-full table-auto text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-2 text-left">Event ID</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Target URL</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {webhooks.map((event) => (
                <tr key={event.id}>
                  <td className="px-4 py-2 text-xs truncate max-w-xs">{event.id}</td>
                  <td className="px-4 py-2">{event.event_type}</td>
                  <td className="px-4 py-2 truncate max-w-xs">{event.target_url}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded ${
                        event.status === 'success'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {event.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-xs text-gray-500">
                    {new Date(event.created_at).toLocaleString()}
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
