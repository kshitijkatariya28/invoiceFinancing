// src/lib/constants.ts

// -----------------------------
// API & Storage Configuration
// -----------------------------
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';
export const ACCESS_TOKEN_KEY = 'access_token';
export const REFRESH_TOKEN_KEY = 'refresh_token';

// -----------------------------
// Role Definitions
// -----------------------------
export enum UserRole {
  Supplier = 'Supplier',
  Buyer = 'Buyer',
  Financier = 'Financier',
  Admin = 'Admin',
}

// -----------------------------
// KYC Statuses
// -----------------------------
export enum KYCStatus {
  Pending = 'pending',
  Verified = 'verified',
  Rejected = 'rejected',
  UnderReview = 'under_review',
}

// -----------------------------
// Support Ticket Categories
// -----------------------------
export const SUPPORT_CATEGORIES = [
  { value: 'kyc_issue', label: 'KYC Issue' },
  { value: 'dispute', label: 'Dispute' },
  { value: 'technical', label: 'Technical Issue' },
  { value: 'other', label: 'Other' },
];

// -----------------------------
// Invoice Statuses
// -----------------------------
export enum InvoiceStatus {
  Draft = 'draft',
  Submitted = 'submitted',
  Approved = 'approved',
  Rejected = 'rejected',
  Paid = 'paid',
  Financed = 'financed',
}

// -----------------------------
// Governance Voting Options
// -----------------------------
export const VOTING_OPTIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'abstain', label: 'Abstain' },
];

// -----------------------------
// Theme
// -----------------------------
export const DEFAULT_THEME = 'light';
export const SUPPORTED_THEMES = ['light', 'dark', 'auto'];

// -----------------------------
// Common UI
// -----------------------------
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_FILE_UPLOAD_SIZE_MB = 5;
