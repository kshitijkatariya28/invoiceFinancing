'use client';

import React from 'react';
import { ContractOut } from '@/schemas/contracts';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ContractCardProps {
  contract: ContractOut;
  onClick?: () => void;
  className?: string;
}

const statusColor = {
  active: 'bg-green-100 text-green-800',
  expired: 'bg-red-100 text-red-800',
  draft: 'bg-yellow-100 text-yellow-800',
  cancelled: 'bg-gray-100 text-gray-800',
};

export const ContractCard: React.FC<ContractCardProps> = ({ contract, onClick, className }) => {
  if (!contract) {
    return (
      <div className="p-4 border rounded-md text-gray-500 text-sm bg-white shadow-sm">
        Contract data not available.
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
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {contract.title || 'Untitled Contract'}
        </h3>
        <Badge className={cn('text-xs px-2 py-1 rounded', statusColor[contract.status as keyof typeof statusColor])}>
          {contract.status}
        </Badge>
      </div>

      <p className="text-sm text-gray-600 mb-2 line-clamp-3">{contract.description || 'No description provided.'}</p>

      <div className="text-xs text-gray-500">
        <div>Created: {format(new Date(contract.created_at), 'PPP')}</div>
        <div>Updated: {format(new Date(contract.updated_at), 'PPP')}</div>
        {contract.expiry_date && <div>Expires: {format(new Date(contract.expiry_date), 'PPP')}</div>}
      </div>
    </div>
  );
};

export default ContractCard;
