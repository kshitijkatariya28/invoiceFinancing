// File: src/schemas/kyc.ts

export interface KYCDocumentOut {
  id: string;
  user_id: string;
  document_type: string;
  file_url: string;
  status: 'pending' | 'verified' | 'rejected';
  created_at: string; // ISO timestamp
}
    