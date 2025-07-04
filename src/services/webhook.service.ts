// src/services/webhook.service.ts

import axios from 'axios';
import { WebhookEventCreate, WebhookEventOut } from '@/schemas/webhook';

const BASE_URL = '/api/v1/webhook';

export class WebhookService {
  /**
   * Trigger a webhook event (queue + dispatch).
   */
  static async triggerWebhook(payload: WebhookEventCreate): Promise<WebhookEventOut> {
    try {
      const response = await axios.post(`${BASE_URL}/trigger`, payload);
      return response.data;
    } catch (error: any) {
      console.error('[WebhookService] triggerWebhook error:', error);
      const msg =
        error?.response?.data?.detail || 'Failed to dispatch webhook event';
      throw new Error(msg);
    }
  }

  /**
   * Fetch list of webhook events (admin only if enforced).
   */
  static async listWebhookEvents(): Promise<WebhookEventOut[]> {
    try {
      const response = await axios.get(BASE_URL);
      return response.data;
    } catch (error: any) {
      console.error('[WebhookService] listWebhookEvents error:', error);
      const msg =
        error?.response?.data?.detail || 'Failed to fetch webhook events';
      throw new Error(msg);
    }
  }

  /**
   * Get details of a specific webhook event.
   */
  static async getWebhookEvent(eventId: string): Promise<WebhookEventOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${eventId}`);
      return response.data;
    } catch (error: any) {
      console.error('[WebhookService] getWebhookEvent error:', error);
      if (error?.response?.status === 404) {
        throw new Error('Webhook event not found');
      }
      throw new Error(
        error?.response?.data?.detail || 'Failed to retrieve webhook event'
      );
    }
  }
}
