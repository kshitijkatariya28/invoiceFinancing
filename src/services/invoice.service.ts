// src/services/invoice.service.ts

import axios, { AxiosResponse } from 'axios';
import {
  InvoiceCreate,
  InvoiceUpdate,
  InvoiceOut,
} from '@/schemas/invoice';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';

const BASE_URL = `${API_BASE_URL}/api/v1/invoices`;

export class InvoiceService {
  // Create invoice (supplier only)
  static async createInvoice(payload: InvoiceCreate): Promise<InvoiceOut> {
    try {
      const token = getAccessToken();
      const response = await axios.post(`${BASE_URL}/`, payload, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] Create invoice failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create invoice');
    }
  }

  // Get invoice by ID
  static async getInvoiceById(invoiceId: string): Promise<InvoiceOut> {
    try {
      const token = getAccessToken();
      const response = await axios.get(`${BASE_URL}/${invoiceId}`, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Get invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch invoice');
    }
  }

  // List invoices with optional filters
  static async listInvoices(params?: {
    supplier_id?: string;
    buyer_id?: string;
    status?: string;
  }): Promise<InvoiceOut[]> {
    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/`,{headers: {"Authorization": `Bearer ${token}`}, params });
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] List invoices failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to list invoices');
    }
  }

  // Update invoice (supplier or admin)
  static async updateInvoice(
    invoiceId: string,
    payload: InvoiceUpdate
  ): Promise<InvoiceOut> {
    try {

      const token = getAccessToken();

      const response = await axios.put(`${BASE_URL}/${invoiceId}`, payload, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Update invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update invoice');
    }
  }

  // Delete invoice (admin only)
  static async deleteInvoice(invoiceId: string): Promise<AxiosResponse> {
    try {
      const token = getAccessToken();
      const response = await axios.delete(`${BASE_URL}/${invoiceId}`, {headers: {"Authorization": `Bearer ${token}`}});

      return response?.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Delete invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete invoice');
    }
  }

  // Transition invoice status (submit, confirm, mark-paid)
  static async transitionStatus(
    invoiceId: string,
    action: 'submit' | 'confirm' | 'mark-paid'
  ): Promise<InvoiceOut> {
    try {

      const token = getAccessToken();

      const response = await axios.post(`${BASE_URL}/${invoiceId}/${action}`, {}, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] ${action} invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || `Failed to ${action} invoice`);
    }
  }

  // Tokenize invoice (supplier)
  static async tokenizeInvoice(invoiceId: string): Promise<InvoiceOut> {
    try {

      const token = getAccessToken();
      const response = await axios.post(`${BASE_URL}/${invoiceId}/tokenize`, {}, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Tokenize invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to tokenize invoice');
    }
  }

  // Mark invoice as funded (financier)
  static async markInvoiceFunded(invoiceId: string): Promise<InvoiceOut> {
    try {
      const token = getAccessToken();

      const response = await axios.post(`${BASE_URL}/${invoiceId}/mark-funded`, {}, {headers: {"Authorization": `Bearer ${token}`}});
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Mark invoice ${invoiceId} as funded failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to mark invoice as funded');
    }
  }

  static async getMyInvoices(): Promise<InvoiceOut[]> {
  try {

    const token = getAccessToken();

    const response = await axios.get(`${BASE_URL}/api/v1/invoices/me`, {

      headers: {

        "Authorization": `Bearer ${token}`

      }

    });
    return response.data;
  } catch (error: any) {
    console.error('[InvoiceService] Failed to fetch my invoices:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to fetch my invoices');
  }
}



}
