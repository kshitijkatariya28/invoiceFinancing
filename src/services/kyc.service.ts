// File: src/services/kyc.service.ts

import axios from 'axios';
import { KYCDocumentOut } from '@/schemas/kyc';

const BASE_URL = '/api/v1/kyc-documents';

export class KYCService {
  static async getAllDocuments(): Promise<KYCDocumentOut[]> {
    try {
      const response = await axios.get(BASE_URL);
      return response.data;
    } catch (error) {
      console.error('[KYCService] Failed to fetch KYC documents:', error);
      throw new Error('Failed to fetch KYC documents');
    }
  }

  static async updateDocumentStatus(
    documentId: string,
    status: 'verified' | 'rejected'
  ): Promise<void> {
    try {
      await axios.patch(`${BASE_URL}/${documentId}/status`, { status });
    } catch (error) {
      console.error(`[KYCService] Failed to update status for ${documentId}:`, error);
      throw new Error('Failed to update KYC status');
    }
  }
}
