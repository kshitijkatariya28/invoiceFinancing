'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  className?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, id, ...props }, ref) => {
    const inputId = id || props.name || `input-${Math.random().toString(36).substring(2, 8)}`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          {...props}
          className={cn(
            'block w-full rounded-md border px-3 py-2 text-sm shadow-sm outline-none transition-all',
            'bg-white dark:bg-gray-900',
            'placeholder-gray-400 dark:placeholder-gray-500',
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
              : 'border-gray-300 focus:border-blue-600 focus:ring-blue-600',
            className
          )}
        />
        {(error || helperText) && (
          <p
            className={cn(
              'mt-1 text-xs',
              error ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
            )}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
