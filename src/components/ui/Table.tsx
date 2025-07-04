'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface Column<T> {
  header: string;
  accessor: keyof T;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  className?: string;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  isLoading?: boolean;
  error?: string | null;
  emptyText?: string;
  className?: string;
}

export const Table = <T extends Record<string, any>>({
  data,
  columns,
  isLoading = false,
  error = null,
  emptyText = 'No data available.',
  className = '',
}: TableProps<T>) => {
  if (error) {
    return (
      <div className="p-4 text-red-600 bg-red-50 dark:bg-red-900 dark:text-red-300 rounded-md">
        Error: {error}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="p-4 text-gray-500 dark:text-gray-400">Loading...</div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="p-4 text-gray-500 dark:text-gray-400 italic">{emptyText}</div>
    );
  }

  return (
    <div className={cn('overflow-x-auto rounded-lg shadow-sm', className)}>
      <table className="min-w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 text-left text-sm">
          <tr>
            {columns.map((col, index) => (
              <th key={index} className={cn('px-4 py-3', col.className)}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-gray-700 dark:text-gray-100 text-sm divide-y divide-gray-200 dark:divide-gray-700">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition">
              {columns.map((col, colIndex) => (
                <td key={colIndex} className={cn('px-4 py-2', col.className)}>
                  {col.render ? col.render(row[col.accessor], row) : String(row[col.accessor])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
