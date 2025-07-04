// src/services/support.service.ts

import axios from 'axios';
import {
  SupportTicketCreate,
  SupportTicketUpdate,
  SupportTicketOut,
} from '@/schemas/support';

const BASE_URL = '/api/v1/support';

export class SupportService {
  /**
   * Create a new support ticket
   */
  static async createTicket(payload: SupportTicketCreate): Promise<SupportTicketOut> {
    try {
      const response = await axios.post(BASE_URL, payload);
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
      const response = await axios.get(`${BASE_URL}/${ticketId}`);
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
      const response = await axios.get(BASE_URL, { params });
      return response.data;
    } catch (error: any) {
      console.error('[SupportService] Failed to list tickets:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch support tickets');
    }
  }

  /**
   * Update an existing support ticket (assigned user or admin only)
   */
  static async updateTicket(
    ticketId: string,
    payload: SupportTicketUpdate
  ): Promise<SupportTicketOut> {
    try {
      const response = await axios.put(`${BASE_URL}/${ticketId}`, payload);
      return response.data;
    } catch (error: any) {
      console.error(`[SupportService] Failed to update ticket ${ticketId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update support ticket');
    }
  }

  /**
   * Delete a support ticket (admin only)
   */
  static async deleteTicket(ticketId: string): Promise<void> {
    try {
      await axios.delete(`${BASE_URL}/${ticketId}`);
    } catch (error: any) {
      console.error(`[SupportService] Failed to delete ticket ${ticketId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete support ticket');
    }
  }
}
