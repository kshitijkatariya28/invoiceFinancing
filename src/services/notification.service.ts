

import axios from 'axios';
import {
  NotificationCreate,
  NotificationUpdate,
  NotificationOut,
  DisputeNotifications,
} from '@/schemas/notification';
import { getAccessToken } from '@/lib/authHelpers';

import { API_BASE_URL } from '@/lib/constants';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/notifications`;

export class NotificationService {
  /**
   * Get all notifications for the current user
   */
  static async listNotifications(): Promise<NotificationOut[]> {
    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error('[NotificationService] Failed to list notifications:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch notifications');
    }
  }

  /**
   * Create a new notification (admin/system only)
   */
  static async createNotification(payload: NotificationCreate): Promise<NotificationOut> {
    try {

      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.post(`${BASE_URL}/`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[NotificationService] Failed to create notification:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create notification');
    }
  }

  /**
   * Update a notification (owner only)
   */
  static async updateNotification(
    notificationId: string,
    payload: NotificationUpdate
  ): Promise<NotificationOut> {
    try {
      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.put(`${BASE_URL}/${notificationId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[NotificationService] Failed to update notification ${notificationId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update notification');
    }
  }

  /**
   * Delete a notification (owner or admin)
   */
  static async deleteNotification(notificationId: string): Promise<void> {
    try {

      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      await axios.delete(`${BASE_URL}/${notificationId}`, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
    } catch (error: any) {
      console.error(`[NotificationService] Failed to delete notification ${notificationId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete notification');
    }
  }

  /**
   * Get a single notification (internal use, e.g., for permission checks)
   */
  static async getNotification(notificationId: string): Promise<NotificationOut | null> {
    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/${notificationId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      if (error?.response?.status === 404) return null;
      console.error(`[NotificationService] Failed to fetch notification ${notificationId}:`, error);
      throw new Error('Failed to fetch notification');
    }
  }

  static async markNotificationAsRead(notificationId: string): Promise<void> {
    try {
      await axios.patch(`${BASE_URL}/${notificationId}/read`);
    } catch (error: any) {
      console.error(`[NotificationService] Failed to mark ${notificationId} as read:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to mark notification as read');
    }
  }
  static async markAllAsRead(): Promise<void> {
    try {
      await axios.patch(`${BASE_URL}/read-all`);
    } catch (error: any) {
      console.error('[NotificationService] Failed to mark all as read:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to mark all notifications as read');
    }
  }

  static async getAllDisputeMessages(dispute_id: string): Promise<DisputeNotifications[] | void> {

    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/user/dispute-notifications?dispute_id=${dispute_id}`, { withCredentials: true });

      return response.data;

    } catch (error: any) {

      console.log(error);

      throw new Error(error?.response?.data?.detail || 'Failed to get all dispute notifications');

    }

  }
}
