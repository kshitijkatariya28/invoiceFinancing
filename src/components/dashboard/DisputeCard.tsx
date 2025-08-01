'use client';

import React from 'react';
import { DisputeOut } from '@/schemas/dispute';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface DisputeCardProps {
  dispute?: DisputeOut;
  onClick?: () => void;
  className?: string;
}

const statusStyles: Record<DisputeOut['status'], string> = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Resolved: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
};

export const DisputeCard: React.FC<DisputeCardProps> = ({ dispute, onClick, className }) => {
  if (!dispute) {
    return (
      <div className="p-4 border rounded-md text-gray-500 text-sm bg-white shadow-sm">
        Dispute data not available.
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={cn(
        'cursor-pointer border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition',
        className
      )}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-md font-semibold text-gray-800 truncate">
          Invoice #{dispute.invoice_id}
        </h3>
        <Badge className={cn('text-xs px-2 py-1 rounded', statusStyles[dispute.status])}>
          {dispute.status}
        </Badge>
      </div>

      <p className="text-sm text-gray-700 font-medium mb-1">
        Reason: {dispute.reason || 'N/A'}
      </p>

      <p className="text-sm text-gray-600 line-clamp-3 mb-2">
        {dispute.description || 'No additional details provided.'}
      </p>

      {dispute.resolution_note && (
        <p className="text-xs italic text-green-700 mb-1">
          Resolution: {dispute.resolution_note}
        </p>
      )}

      <div className="text-xs text-gray-500">
        <span>Created: {format(new Date(dispute.created_at), 'PPP')}</span>
        <span className="ml-4">Updated: {format(new Date(dispute.updated_at), 'PPP')}</span>
      </div>
    </div>
  );
};

export default DisputeCard;
