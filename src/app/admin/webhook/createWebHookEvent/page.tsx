'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { WebhookService } from '@/services/webhook.service';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface FormData {
  event_type: string;
  target_url: string;
  payload: string; // JSON string
}

export default function TriggerWebhookPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      const parsedPayload = JSON.parse(data.payload);
      await WebhookService.triggerWebhook({
        event_type: data.event_type,
        target_url: data.target_url,
        payload: parsedPayload,
      });
      toast.success('Webhook triggered');
      router.push('/admin/webhook');
    } catch (err: any) {
      toast.error(err.message || 'Trigger failed');
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Trigger Webhook</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label>Event Type</label>
          <Input {...register('event_type', { required: true })} />
        </div>
        <div>
          <label>Target URL</label>
          <Input type="url" {...register('target_url', { required: true })} />
        </div>
        <div>
          <label>Payload (JSON)</label>
          <textarea
            {...register('payload', { required: true })}
            className="w-full border rounded p-2"
            rows={6}
            placeholder={`{ "key": "value" }`}
          />
        </div>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Triggering...' : 'Trigger'}
        </Button>
      </form>
    </div>
  );
}
