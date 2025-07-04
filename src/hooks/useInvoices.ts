import { useState, useCallback } from 'react';
import {
  InvoiceCreate,
  InvoiceUpdate,
  InvoiceOut,
} from '@/schemas/invoice';
import { InvoiceService } from '@/services/invoice.service';

export const useInvoices = () => {
  const [invoices, setInvoices] = useState<InvoiceOut[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceOut | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all invoices
  const fetchInvoices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await InvoiceService.listInvoices();
      setInvoices(data);
    } catch (err: any) {
      console.error('[useInvoices] Failed to fetch invoices:', err);
      setError(err?.message || 'Failed to fetch invoices');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch single invoice
  const fetchInvoiceById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await InvoiceService.getInvoiceById(id);
      setSelectedInvoice(data);
    } catch (err: any) {
      console.error(`[useInvoices] Failed to fetch invoice ${id}:`, err);
      setError(err?.message || 'Failed to fetch invoice details');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new invoice
  const createInvoice = useCallback(async (payload: InvoiceCreate): Promise<InvoiceOut | null> => {
    setLoading(true);
    setError(null);
    try {
      const created = await InvoiceService.createInvoice(payload);
      setInvoices(prev => [...prev, created]);
      return created;
    } catch (err: any) {
      console.error('[useInvoices] Failed to create invoice:', err);
      setError(err?.message || 'Failed to create invoice');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update an existing invoice
  const updateInvoice = useCallback(async (id: string, payload: InvoiceUpdate): Promise<InvoiceOut | null> => {
    setLoading(true);
    setError(null);
    try {
      const updated = await InvoiceService.updateInvoice(id, payload);
      setInvoices(prev => prev.map(inv => (inv.id === id ? updated : inv)));
      return updated;
    } catch (err: any) {
      console.error(`[useInvoices] Failed to update invoice ${id}:`, err);
      setError(err?.message || 'Failed to update invoice');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    invoices,
    selectedInvoice,
    loading,
    error,
    fetchInvoices,
    fetchInvoiceById,
    createInvoice,
    updateInvoice,
  };
};
