'use client';

import React from 'react';
import { format } from 'date-fns';
import { BanknoteIcon, CalendarIcon, InfoIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentDetailsProps {
  payment?: {
    id: string;
    invoice_id: string;
    amount: number;
    currency: string;
    status: 'pending' | 'completed' | 'failed';
    paid_at?: string;
    method?: string;
    reference?: string;
  };
  className?: string;
}

const statusColors: Record<string, string> = {
  pending: 'text-yellow-500',
  completed: 'text-green-600',
  failed: 'text-red-500',
};

const PaymentDetails: React.FC<PaymentDetailsProps> = ({ payment, className }) => {
  if (!payment) {
    return (
      <div className="p-4 rounded border text-sm text-gray-500 bg-white shadow-sm">
        Payment details not available.
      </div>
    );
  }

  const {
    invoice_id,
    amount,
    currency,
    status,
    paid_at,
    method,
    reference,
  } = payment;

  return (
    <div className={cn('rounded-lg border bg-white shadow-sm p-5', className)}>
      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <BanknoteIcon className="w-5 h-5 text-gray-600" />
        Payment Information
      </h3>

      <div className="space-y-2 text-sm text-gray-700">
        <div className="flex justify-between">
          <span>Invoice ID:</span>
          <span className="font-medium">{invoice_id || 'N/A'}</span>
        </div>
        <div className="flex justify-between">
          <span>Amount Paid:</span>
          <span className="font-medium">
            {currency} {amount?.toFixed(2) || '0.00'}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Status:</span>
          <span className={cn('capitalize font-semibold', statusColors[status] || 'text-gray-600')}>
            {status}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Paid At:</span>
          <span>
            {paid_at ? format(new Date(paid_at), 'dd MMM yyyy, hh:mm a') : 'Not Paid'}
          </span>
        </div>
        {method && (
          <div className="flex justify-between">
            <span>Payment Method:</span>
            <span className="capitalize">{method}</span>
          </div>
        )}
        {reference && (
          <div className="flex justify-between">
            <span>Reference ID:</span>
            <span>{reference}</span>
          </div>
        )}
      </div>

      {status === 'failed' && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-600 flex items-start gap-2">
          <InfoIcon className="w-4 h-4 mt-0.5" />
          <span>Payment failed. Please retry or contact support.</span>
        </div>
      )}
    </div>
  );
};

export default PaymentDetails;
