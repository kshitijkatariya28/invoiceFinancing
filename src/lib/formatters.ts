// src/lib/formatters.ts

import { KYCStatus, InvoiceStatus } from '@/lib/constants';

/**
 * Format a date into a readable string (e.g., "Jul 3, 2025")
 */
export function formatDate(dateStr?: string | Date, locale = 'en-US'): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

/**
 * Format a datetime string (e.g., "Jul 3, 2025, 3:04 PM")
 */
export function formatDateTime(dateStr?: string | Date, locale = 'en-US'): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

/**
 * Format a number with comma separators (e.g., 1234567 -> "1,234,567")
 */
export function formatNumber(value: number | string, locale = 'en-US'): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return new Intl.NumberFormat(locale).format(num);
}

/**
 * Format currency (e.g., 1234.56 -> "$1,234.56")
 */
export function formatCurrency(
  value: number | string,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(num);
}

/**
 * Capitalize the first letter of a word
 */
export function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/**
 * Get readable KYC status label
 */
export function getKYCStatusLabel(status: KYCStatus): string {
  switch (status) {
    case KYCStatus.Pending:
      return 'Pending Review';
    case KYCStatus.Verified:
      return 'Verified';
    case KYCStatus.Rejected:
      return 'Rejected';
    case KYCStatus.UnderReview:
      return 'Under Review';
    default:
      return 'Unknown';
  }
}

/**
 * Get readable Invoice status label
 */
export function getInvoiceStatusLabel(status: InvoiceStatus): string {
  return capitalize(status.replace(/_/g, ' '));
}

/**
 * Truncate a long string (e.g., for hashes or IDs)
 */
export function truncateMiddle(str: string, maxLength = 12): string {
  if (!str || str.length <= maxLength) return str;
  const half = Math.floor((maxLength - 3) / 2);
  return `${str.slice(0, half)}...${str.slice(-half)}`;
}
