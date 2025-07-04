import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div
      className={cn(
        'rounded-2xl border border-gray-200 bg-white shadow-sm dark:bg-gray-900 dark:border-gray-700',
        className
      )}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }: CardHeaderProps) => {
  return (
    <div
      className={cn(
        'border-b border-gray-200 px-4 py-3 font-semibold text-gray-800 dark:text-white dark:border-gray-700',
        className
      )}
    >
      {children}
    </div>
  );
};

export const CardBody = ({ children, className }: CardBodyProps) => {
  return (
    <div className={cn('px-4 py-3 text-sm text-gray-700 dark:text-gray-300', className)}>
      {children}
    </div>
  );
};

export const CardFooter = ({ children, className }: CardFooterProps) => {
  return (
    <div
      className={cn(
        'border-t border-gray-200 px-4 py-2 text-right dark:border-gray-700',
        className
      )}
    >
      {children}
    </div>
  );
};
