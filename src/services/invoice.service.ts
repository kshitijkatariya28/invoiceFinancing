// src/services/invoice.service.ts

import { getAccessToken } from '@/lib/authHelpers';
import { API_BASE_URL } from '@/lib/constants';
import {
  BuyerPendingInvoices,
  CreatedPaymentDetails,
  FinancedInvoiceOfUser,
  InvoiceCreate,
  InvoiceOut,
  InvoicesFinancedByFinancier,
  InvoiceUpdate,
} from '@/schemas/invoice';
import axios, { AxiosResponse } from 'axios';

const BASE_URL = `${API_BASE_URL}/api/v1/invoices`;

export class InvoiceService {
  private static getAuthHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`,
      },
    };
  }

  // Create invoice
  // static async createInvoice(payload: InvoiceCreate): Promise<InvoiceOut> {
  static async createInvoice(payload: FormData): Promise<InvoiceOut> {
    try {
      const response = await axios.post(`${BASE_URL}/`, payload, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] Create invoice failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create invoice');
    }
  }

  // Get invoice by ID
  static async getInvoiceById(invoiceId: string): Promise<InvoiceOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${invoiceId}`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Get invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch invoice');
    }
  }

  // List invoices
  static async listInvoices(params?: {
    supplier_id?: string;
    buyer_id?: string;
    status?: string;
  }): Promise<InvoiceOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/`, {
        ...this.getAuthHeaders(),
        params,
      });
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] List invoices failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to list invoices');
    }
  }

  // Update invoice
  static async updateInvoice(invoiceId: string, payload: InvoiceUpdate): Promise<InvoiceOut> {
    try {
      const response = await axios.put(`${BASE_URL}/${invoiceId}`, payload, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Update invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update invoice');
    }
  }

  // Delete invoice
  static async deleteInvoice(invoiceId: string): Promise<void> {
    try {
      await axios.delete(`${BASE_URL}/${invoiceId}`, this.getAuthHeaders());
    } catch (error: any) {
      console.error(`[InvoiceService] Delete invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete invoice');
    }
  }

  // Submit, Confirm, Mark Paid
  static async transitionStatus(invoiceId: string, action: 'submit' | 'confirm' | 'mark-paid', amount?: number): Promise<InvoiceOut> {
    try {
      
      if(action === "mark-paid"){

        const response = await axios.post(`${BASE_URL}/${invoiceId}/${action}?amount=${amount}`, {}, this.getAuthHeaders());
        // const response = await axios.post(`${API_BASE_URL}/api/v1/repayments/onchain/deposit?invoice_id=${invoiceId}&amount_wei=${amount}`, {}, this.getAuthHeaders());

        console.log("the response i am getting from mark paid is", response?.data);
        return response.data;

      } else if(action === "confirm"){

        // const invoice_id: string = "0x7b2e8d567d044b69108754416489f5a58b2391ca888850d84472a4f2f759d7e9";

        // const response = await axios.post(`${BASE_URL}/${invoiceId}/${action}`, {invoice_id:invoiceId}, this.getAuthHeaders());
        // const response = await axios.post(`${BASE_URL}/${action}`,{invoice_id:invoiceId?.toString()}, this.getAuthHeaders());
        const response = await axios.post(`${BASE_URL}/${action}`,{}, {...this.getAuthHeaders() ,params: {invoice_id: invoiceId?.toString()}});

        // console.log("the invoice id we are passing is", invoice_id);
        // const response = await axios.post(`http://localhost:5001/api/v1/invoice/approve?invoice_id=${invoice_id}`,{});
        console.log("Its working")
        return response.data;
        
      }else{

        const response = await axios.post(`${BASE_URL}/${invoiceId}/${action}`, {}, this.getAuthHeaders());
        return response.data;


      }
      
      
      
    } catch (error: any) {
      console.error(`[InvoiceService] ${action} invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || `Failed to ${action} invoice`);
    }
  }

  // Tokenize invoice
  static async tokenizeInvoice(invoiceId: string): Promise<InvoiceOut> {
    try {
      const response = await axios.post(`${BASE_URL}/${invoiceId}/tokenize`, {}, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Tokenize invoice ${invoiceId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to tokenize invoice');
    }
  }


  static async fractionaliseInvoice(invoice_id: string, num_fractions: number): Promise<AxiosResponse | void> {

    try {

      const response = await axios.post(`${API_BASE_URL}/fractionalize/create/fractionalize`, {invoice_id,num_fractions}, this.getAuthHeaders());

      return response?.data;
      
    } catch (error: any) {

      console.log(error);

      throw new Error(error?.message);
      
    }

  }

  static async getFinancedInvoicesOfAUser(): Promise<FinancedInvoiceOfUser[] | void> {

    try {

      const response = await axios.get(`${BASE_URL}/supplier/financed-invoices`, this.getAuthHeaders());
      
      return response?.data;

    } catch (error) {

      console.log(error);

      throw error;
      
    }

  }
  static async getInvoicesFinancedByFinancier(): Promise<InvoicesFinancedByFinancier[] | void> {

    try {

      const response = await axios.get(`${BASE_URL}/financier/invoices`, this.getAuthHeaders());
      
      return response?.data;

    } catch (error) {

      console.log(error);

      throw error;
      
    }

  }
  static async getBuyerPendingInvoices(): Promise<BuyerPendingInvoices | void> {

    try {

      const response = await axios.get(`${BASE_URL}/buyer/invoices`, this.getAuthHeaders());
      
      return response?.data;

    } catch (error) {

      console.log(error);

      throw error;
      
    }

  }

  static async makeFiatPaymentOfInvoice(invoice_id: string): Promise<CreatedPaymentDetails | void> {

    try {

      const body = {

        invoice_id
        
      }
      const response = await axios.post(`${API_BASE_URL}/api/v1/invoice-payments/order`, body, this.getAuthHeaders());

      return response?.data;
      
    } catch (error) {

      console.log(error);
      throw error;
      
    }

  }

  static async verifyPaymentOfInvoice(order_id: string): Promise<AxiosResponse | void>{

    try {
      
      const response = await axios.get(`${API_BASE_URL}/api/v1/invoice-payments/verify`, {params: {order_id}, ...this.getAuthHeaders()});
      return response;

    } catch (error) {

      console.log(error);
      throw error;
      
    }

  }

  // Mark invoice as funded
  static async markInvoiceFunded(invoiceId: string): Promise<InvoiceOut> {
    try {
      const response = await axios.post(`${BASE_URL}/${invoiceId}/mark-funded`, {}, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error(`[InvoiceService] Mark invoice ${invoiceId} as funded failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to mark invoice as funded');
    }
  }











  static async createOnChain(invoiceId: string, amount: number, dueDate: number, supplier: string, buyer: string): Promise<{ tx_hash: string }> {
  try {
    const response = await axios.post(
      `${BASE_URL}/${invoiceId}/onchain-create`,
      null, 
      {
        ...this.getAuthHeaders(),
        params: {
          amount,
          due_date: dueDate,
          supplier,
          buyer,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.error('[InvoiceService] On-chain create failed:', error);
    throw new Error(error?.response?.data?.detail || 'Failed to create invoice on-chain');
  }
}

  // On-chain: Approve invoice
  static async approveOnChain(invoiceId: string): Promise<{ tx_hash: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/${invoiceId}/onchain-approve`, {}, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] On-chain approve failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to approve invoice on-chain');
    }
  }

  // On-chain: Pay invoice
  static async payOnChain(invoiceId: string, amount: number): Promise<{ tx_hash: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/${invoiceId}/onchain-pay`, {},  {
        ...this.getAuthHeaders(),
        params: {
          amount,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] On-chain pay failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to pay invoice on-chain');
    }
  }

  // On-chain: Claim payment
  static async claimOnChain(invoiceId: string): Promise<{ tx_hash: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/${invoiceId}/onchain-claim`, {}, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] On-chain claim failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to claim invoice on-chain');
    }
  }

  // On-chain: Get invoice details
  static async fetchOnChain(invoiceId: string): Promise<any> {
    try {
      const response = await axios.get(`${BASE_URL}/${invoiceId}/onchain`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] Fetch on-chain invoice failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch invoice on-chain');
    }
  }

  // On-chain: Emergency withdraw
  static async emergencyWithdraw(): Promise<{ tx_hash: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/emergency-withdraw`, {}, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] Emergency withdraw failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to perform emergency withdraw');
    }
  }

  // Custom helper to fetch logged-in user's invoices
  static async getMyInvoices(): Promise<InvoiceOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/me`, this.getAuthHeaders());
      return response.data;
    } catch (error: any) {
      console.error('[InvoiceService] Get my invoices failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch my invoices');
    }
  }
}
