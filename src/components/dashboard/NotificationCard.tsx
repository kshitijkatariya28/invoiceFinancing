'use client';

import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { BellIcon, CheckCircleIcon, AlertTriangleIcon } from 'lucide-react';
import { NotificationOut } from '@/schemas/notification';
import { cn } from '@/lib/utils';

interface NotificationCardProps {
  notification?: NotificationOut;
  onClick?: () => void;
  className?: string;
}

const iconMap: Record<string, React.ReactNode> = {
  info: <BellIcon className="h-5 w-5 text-blue-500" />,
  success: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
  warning: <AlertTriangleIcon className="h-5 w-5 text-yellow-500" />,
  error: <AlertTriangleIcon className="h-5 w-5 text-red-500" />,
};

const NotificationCard: React.FC<NotificationCardProps> = ({ notification, onClick, className }) => {
  if (!notification) {
    return (
      <div className="p-4 text-sm text-gray-500 border rounded bg-white shadow-sm">
        Notification not available
      </div>
    );
  }

  const {
    id,
    title,
    message,
    type = 'info',
    created_at,
    is_read = false,
  } = notification;

  return (
    <div
      key={id}
      onClick={onClick}
      className={cn(
        'p-4 rounded border flex items-start gap-3 bg-white shadow-sm hover:shadow-md transition cursor-pointer',
        !is_read ? 'border-blue-500' : 'border-gray-200',
        className
      )}
    >
      <div className="mt-1">
        {iconMap[type] ?? <BellIcon className="h-5 w-5 text-gray-400" />}
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-gray-800 mb-1">{title || 'Untitled Notification'}</h4>
        <p className="text-sm text-gray-600">{message || 'No details provided.'}</p>
        <p className="text-xs text-gray-400 mt-1">
          {created_at
            ? formatDistanceToNow(new Date(created_at), { addSuffix: true })
            : 'Some time ago'}
        </p>
      </div>
    </div>
  );
};

export default NotificationCard;
