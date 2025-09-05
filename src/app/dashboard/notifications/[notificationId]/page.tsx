'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { NotificationService } from '@/services/notification.service';
import { NotificationOut } from '@/schemas/notification';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';

export default function NotificationDetailPage() {
  // const { notificationId } = useParams();
  const params = useParams();

  const notificationId = params!.notificationId;

  const router = useRouter();

  const [notification, setNotification] = useState<NotificationOut | null>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset } = useForm<any>();

  useEffect(() => {
    async function fetchData() {
      if (typeof notificationId === 'string') {
        try {
          const res = await NotificationService.getNotification(notificationId);
          if (res) {
            setNotification(res);
            reset({
              ...res,
              sent_at: res.sent_at?.slice(0, 16),
            });
          }
        } catch (err: any) {
          toast.error(err.message || 'Failed to fetch notification');
        } finally {
          setLoading(false);
        }
      }
    }

    fetchData();
  }, [notificationId, reset]);

  const onSubmit = async (data: any) => {
    if (!notification) return;
    try {
      const updated = await NotificationService.updateNotification(notification.id, {
        ...data,
        sent_at: new Date(data.sent_at).toISOString(),
      });
      setNotification(updated);
      setEditing(false);
      toast.success('Notification updated');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update notification');
    }
  };

  const handleDelete = async () => {
    if (!notification) return;
    if (!confirm('Are you sure you want to delete this notification?')) return;

    try {
      await NotificationService.deleteNotification(notification.id);
      toast.success('Notification deleted');
      router.push('/dashboard/notifications');
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete notification');
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (!notification) return <p className="p-6">Notification not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Notification Details</h1>

      {!editing ? (
        <div className="space-y-2">
          <Detail label="User ID" value={notification.user_id} />
          <Detail label="Type" value={notification.type} />
          <Detail label="Title" value={notification.title} />
          <Detail label="Message" value={notification.message} />
          <Detail label="Channel ID" value={notification.channel_id as string} />
          <Detail label="Trigger Event" value={notification.trigger_event as string} />
          <Detail label="Status" value={notification.status} />
          <Detail label="Sent At" value={notification.sent_at as string} />
          <Detail label="Is Read" value={notification.is_read ? 'Yes' : 'No'} />
          <div className="flex gap-4 mt-4">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
{/* 
            <div>
                <label>Type</label>
                <Input {...register('type')} />

            </div>
            <div>
                
                <label>Title</label>
                <Input {...register('title')} />


            </div>
            <div>

                <label>Message</label>
                <Input {...register('message')} />


            </div> */}
            <div>

                <label>Channel ID</label>
                <Input {...register('channel_id')} />


            </div>
            
            <div>

                <label>Trigger Event</label>
                <Input {...register('trigger_event')} />


            </div>
            <div>

                <label>Sent At</label>
                <Input type="datetime-local" {...register('sent_at')} />


            </div>

  
          <div>
        <label>Status</label>
          <select {...register('status')} className="w-full border rounded p-2">
            <option value="Queued">Queued</option>
            <option value="Sent">Sent</option>
            <option value="Failed">Failed</option>
          </select>
          </div>
          
          {/* <label className="block">
            <input type="checkbox" {...register('is_read')} className="mr-2" />
            Mark as Read
          </label> */}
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
    <div className="flex justify-between text-sm">
      <span className="font-semibold">{label}:</span>
      <span>{value}</span>
    </div>
  );
}
