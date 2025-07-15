'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { NotificationService } from '@/services/notification.service';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'react-hot-toast';

interface CreateNotificationForm {
  user_id: string;
  type: string;
  title: string;
  message: string;
  is_read: boolean;
  status: string;
  channel_id: string;
  trigger_event: string;
  sent_at: string;
}

export default function CreateNotificationPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateNotificationForm>();

  const onSubmit = async (data: CreateNotificationForm) => {
    try {
      await NotificationService.createNotification({
        ...data,
        sent_at: new Date(data.sent_at).toISOString(),
      } as any);

      toast.success('Notification created successfully');
      router.push('/dashboard/notifications');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create notification');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-4">Create Notification</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div>

            <label>User ID</label>
            <Input {...register('user_id', { required: true })} />

        </div>

        <div>

            <label>Type</label>
            <Input {...register('type', { required: true })} />

        </div>

        <div>

            <label>Title</label>
            <Input {...register('title', { required: true })} />

        </div>
        <div>

            <label>Message</label>
            <Input {...register('message', { required: true })} />

        </div>
        <div>

            <label>Channel ID</label>
            <Input {...register('channel_id', { required: true })} />

        </div>
        <div>

            <label>Trigger Event</label>
            <Input {...register('trigger_event')} />

        </div>
        <div>

            <label>Sent At</label>
            <Input type="date" {...register('sent_at')} />

        </div>

        <select {...register('status')} className="w-full border rounded p-2">
          <option value="Queued">Queued</option>
          <option value="Sent">Sent</option>
          <option value="Failed">Failed</option>
        </select>
        {/* <label className="block">
          <input type="checkbox" {...register('is_read')} className="mr-2" />
          Mark as Read
        </label> */}
        <Button type="submit">Create</Button>
      </form>
    </div>
  );
}
