// src/services/erp.service.ts

import axios from 'axios';
import {
  ERPInvoiceLinkCreate,
  ERPInvoiceLinkUpdate,
  ERPInvoiceLinkOut,
} from '@/schemas/erp';

const BASE_URL = '/api/v1/erp';

export class ERPService {
  /**
   * Push an invoice from ERP via webhook.
   */
  static async pushInvoiceWebhook(payload: ERPInvoiceLinkCreate): Promise<ERPInvoiceLinkOut> {
    try {
      const response = await axios.post(`${BASE_URL}/webhook/invoice`, payload);
      return response.data;
    } catch (error: any) {
      console.error('[ERPService] Webhook invoice push failed:', error);
      const message = error?.response?.data?.detail || 'Failed to push invoice from ERP system';
      throw new Error(message);
    }
  }

  /**
   * Register a new ERP system (metadata-only).
   */
  static async registerERPSystem(name: string): Promise<{ message: string; status: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/register-system`, null, {
        params: { name },
      });
      return response.data;
    } catch (error: any) {
      console.error('[ERPService] ERP system registration failed:', error);
      const message = error?.response?.data?.detail || 'Failed to register ERP system';
      throw new Error(message);
    }
  }
}
