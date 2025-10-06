

import axios from 'axios';
import { WebhookEventCreate, WebhookEventOut } from '@/schemas/webhook';


import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/webhook`;

export class WebhookService {

  static async triggerWebhook(payload: WebhookEventCreate): Promise<WebhookEventOut> {
    try {
      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.post(`${BASE_URL}/trigger`, payload, {withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },});
      return response.data;
    } catch (error: any) {
      console.error('[WebhookService] triggerWebhook error:', error);
      const msg =
        error?.response?.data?.detail || 'Failed to dispatch webhook event';
      throw new Error(msg);
    }
  }


  static async listWebhookEvents(): Promise<WebhookEventOut[]> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/`, {withCredentials: true});
      return response.data;
    } catch (error: any) {
      console.error('[WebhookService] listWebhookEvents error:', error);
      const msg =
        error?.response?.data?.detail || 'Failed to fetch webhook events';
      throw new Error(msg);
    }
  }


  static async getWebhookEvent(eventId: string): Promise<WebhookEventOut> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/${eventId}`, {withCredentials: true});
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
