// src/services/support.service.ts

import axios from 'axios';
import {
  SupportTicketCreate,
  SupportTicketUpdate,
  SupportTicketOut,
} from '@/schemas/support';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/support`;

export class SupportService {
  /**
   * Create a new support ticket
   */
  static async createTicket(payload: SupportTicketCreate): Promise<SupportTicketOut> {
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
      console.error('[SupportService] Failed to create support ticket:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create support ticket');
    }
  }

  /**
   * Get support ticket by ID
   */
  static async getTicket(ticketId: string): Promise<SupportTicketOut> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/${ticketId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[SupportService] Failed to fetch ticket ${ticketId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to retrieve support ticket');
    }
  }

  /**
   * List support tickets, optionally filtered by user_id, assigned_to, or status
   */
  static async listTickets(params?: {
    user_id?: string;
    assigned_to?: string;
    status_filter?: string;
  }): Promise<SupportTicketOut[]> {
    try {
      const token = getAccessToken();

      console.log("The token we are getting is", token)

      const response = await axios.get(`${BASE_URL}/`, { withCredentials: true, params });
      return response.data;
    } catch (error: any) {
      console.error('[SupportService] Failed to list tickets:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch support tickets');
    }
  }


  static async updateTicket(
    ticketId: string,
    payload: SupportTicketUpdate
  ): Promise<SupportTicketOut> {
    try {
      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.put(`${BASE_URL}/${ticketId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[SupportService] Failed to update ticket ${ticketId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update support ticket');
    }
  }


  static async deleteTicket(ticketId: string): Promise<void> {
    try {
      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      await axios.delete(`${BASE_URL}/${ticketId}`, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
    } catch (error: any) {
      console.error(`[SupportService] Failed to delete ticket ${ticketId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete support ticket');
    }
  }
}
