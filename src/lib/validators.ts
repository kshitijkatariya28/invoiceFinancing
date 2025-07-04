// src/lib/validators.ts

import { z } from 'zod';

// ----------------------
// Basic Format Validators
// ----------------------

/**
 * Validate if the given string is a valid email
 */
export const isValidEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Validate if the password meets basic strength criteria
 */
export const isValidPassword = (password: string): boolean => {
  const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
};

/**
 * Validate E.164 formatted mobile numbers
 */
export const isValidMobileNumber = (mobile: string): boolean => {
  const regex = /^\+?[1-9]\d{7,14}$/;
  return regex.test(mobile);
};

/**
 * Validate Indian PAN format (e.g. ABCDE1234F)
 */
export const isValidPAN = (pan: string): boolean => {
  const regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return regex.test(pan);
};

/**
 * Validate Indian Aadhaar format (12-digit numeric)
 */
export const isValidAadhaar = (aadhaar: string): boolean => {
  const regex = /^\d{12}$/;
  return regex.test(aadhaar);
};

/**
 * Validate Indian GSTIN format
 */
export const isValidGSTIN = (gstin: string): boolean => {
  const regex = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/;
  return regex.test(gstin);
};

// ----------------------
// File Upload Validators
// ----------------------

/**
 * Check if file size is within limit (in bytes)
 */
export const isValidFileSize = (file: File, maxSizeMB = 5): boolean => {
  return file.size <= maxSizeMB * 1024 * 1024;
};

/**
 * Validate file type based on MIME type or extension
 */
export const isAllowedFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.includes(file.type);
};

// ----------------------
// Zod Schemas for Forms
// ----------------------

export const passwordSchema = z
  .string()
  .min(8, { message: 'Password must be at least 8 characters' })
  .regex(/[A-Za-z]/, { message: 'Must contain at least one letter' })
  .regex(/\d/, { message: 'Must contain at least one number' });

export const emailSchema = z
  .string()
  .min(1, { message: 'Email is required' })
  .email({ message: 'Invalid email address' });

export const mobileSchema = z
  .string()
  .min(8, { message: 'Mobile number is required' })
  .regex(/^\+?[1-9]\d{7,14}$/, { message: 'Invalid mobile number format' });

export const nameSchema = z
  .string()
  .min(2, { message: 'Name is too short' })
  .max(100, { message: 'Name is too long' });

export const panSchema = z
  .string()
  .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, { message: 'Invalid PAN number' });

export const aadhaarSchema = z
  .string()
  .regex(/^\d{12}$/, { message: 'Aadhaar must be a 12-digit number' });

export const gstinSchema = z
  .string()
  .regex(/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/, { message: 'Invalid GSTIN format' });

// ----------------------
// Utility Functions
// ----------------------

export const passwordsMatch = (password: string, confirmPassword: string): boolean => {
  return password === confirmPassword;
};

export const validateField = <T>(schema: z.ZodType<T>, value: unknown): string | null => {
  const result = schema.safeParse(value);
  return result.success ? null : result.error.errors[0]?.message || 'Invalid input';
};

/**
 * Validate file with custom rules
 */
export const validateFileUpload = (
  file: File,
  allowedTypes: string[] = ['application/pdf', 'image/png', 'image/jpeg'],
  maxSizeMB = 5
): string | null => {
  if (!file) return 'No file selected';
  if (!isAllowedFileType(file, allowedTypes)) return 'Invalid file type';
  if (!isValidFileSize(file, maxSizeMB)) return `File must be under ${maxSizeMB}MB`;
  return null;
};
