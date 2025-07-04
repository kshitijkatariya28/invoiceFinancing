'use client';

import React from 'react';
import { InvoiceOut } from '@/schemas/invoice';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface InvoiceCardProps {
  invoice: InvoiceOut;
  onClick?: () => void;
  className?: string;
}

const statusStyles: Record<InvoiceOut['status'], string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  paid: 'bg-blue-100 text-blue-800',
  financed: 'bg-indigo-100 text-indigo-800',
};

const InvoiceCard: React.FC<InvoiceCardProps> = ({ invoice, onClick, className }) => {
  if (!invoice) {
    return (
      <div className="p-4 border rounded-md text-gray-500 text-sm bg-white shadow-sm">
        Invoice data is unavailable.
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
          #{invoice.invoice_number || invoice.id}
        </h3>
        <Badge className={cn('text-xs px-2 py-1 rounded', statusStyles[invoice.status] || 'bg-gray-100 text-gray-800')}>
          {invoice.status}
        </Badge>
      </div>

      <div className="text-sm text-gray-600 mb-1">
        <span className="font-medium">Buyer:</span> {invoice.buyer_name || 'N/A'}
      </div>
      <div className="text-sm text-gray-600 mb-1">
        <span className="font-medium">Supplier:</span> {invoice.supplier_name || 'N/A'}
      </div>

      <div className="text-sm text-gray-600 mb-2">
        <span className="font-medium">Amount:</span> ₹{invoice.amount?.toLocaleString('en-IN') || '0.00'}
      </div>

      <div className="text-xs text-gray-500">
        Issued: {invoice.issue_date ? format(new Date(invoice.issue_date), 'PPP') : 'N/A'}
        <span className="ml-4">
          Due: {invoice.due_date ? format(new Date(invoice.due_date), 'PPP') : 'N/A'}
        </span>
      </div>
    </div>
  );
};

export default InvoiceCard;
