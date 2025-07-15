'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { NotificationService } from '@/services/notification.service';
import { NotificationOut } from '@/schemas/notification';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function NotificationListPage() {
  const [notifications, setNotifications] = useState<NotificationOut[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await NotificationService.listNotifications();

        console.log("the response getting from listNotifications is", res);
        setNotifications(res);
      } catch (err: any) {
        toast.error(err.message || 'Failed to load notifications');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <Button onClick={() => router.push('/dashboard/notifications/createNotification')}>Create Notification</Button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className="border rounded p-4 shadow flex flex-col sm:flex-row sm:justify-between"
          >
            <div>
              <p className="font-semibold">{notif.title}</p>
              <p className="text-sm text-gray-600">{notif.message}</p>
              <p className="text-xs text-gray-400 mt-1">{notif.status} • {notif.type}</p>
            </div>
            <Link href={`/dashboard/notifications/${notif.id}`}>
              <Button variant="outline" className="mt-2 sm:mt-0">View</Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
