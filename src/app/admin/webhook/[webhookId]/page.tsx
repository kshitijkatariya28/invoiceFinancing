'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { WebhookService } from '@/services/webhook.service';
import { WebhookEventOut } from '@/schemas/webhook';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';

export default function WebhookDetailPage() {
  // const { webhookId:id } = useParams();
  const params = useParams();
  const id = params!.webhookId;
  const [event, setEvent] = useState<WebhookEventOut | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async() => {

      try {

        const data = await WebhookService.getWebhookEvent(id as string);
        console.log("the data we are getting from webhook event is", data);

        setEvent(data);
        
      } catch (error: any) {

        console.log(error);
        toast.error(error.message || 'Failed to load')
        
      }finally{

        setLoading(false);

      }

    }

    fetchData();

  }, [id]);

  if (loading) return <Loader />;
  if (!event) return <p className="p-4">Webhook event not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Webhook Event Details</h1>
      <div className="border rounded p-4 space-y-2">
        <Field label="Event Type" value={event.event_type} />
        <Field label="Target URL" value={event.target_url} />
        <Field label="Status" value={event.status} />
        <Field label="Response Code" value={event.response_code} />
        <Field label="Response Body" value={event.response_body} />
        <Field label="Retry Count" value={event.retry_count} />
        <Field label="Last Attempt At" value={new Date(event.last_attempt_at).toLocaleString()} />
        <Field label="Created At" value={new Date(event.created_at).toLocaleString()} />
        <div>
          <label className="font-semibold">Payload</label>
          <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
            {JSON.stringify(event.payload, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: any }) {
  return (
    <div>
      <label className="font-semibold">{label}</label>
      <div>{String(value)}</div>
    </div>
  );
}
