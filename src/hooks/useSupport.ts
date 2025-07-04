import { useCallback, useEffect, useState } from 'react';
import {
  SupportTicketCreate,
  SupportTicketOut,
  SupportTicketUpdate,
} from '@/schemas/support';
import { SupportService } from '@/services/support.service';

export const useSupport = () => {
  const [tickets, setTickets] = useState<SupportTicketOut[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all tickets for current user (or filters can be added later)
  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await SupportService.listTickets();
      setTickets(data);
    } catch (err: any) {
      console.error('[useSupport] Failed to fetch tickets:', err);
      setError(err?.message || 'Failed to load support tickets');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new ticket
  const createTicket = useCallback(async (payload: SupportTicketCreate) => {
    setError(null);
    try {
      const newTicket = await SupportService.createTicket(payload);
      setTickets((prev) => [newTicket, ...prev]);
      return newTicket;
    } catch (err: any) {
      console.error('[useSupport] Failed to create ticket:', err);
      setError(err?.message || 'Failed to create support ticket');
      throw err;
    }
  }, []);

  // Update an existing ticket
  const updateTicket = useCallback(async (ticketId: string, payload: SupportTicketUpdate) => {
    setError(null);
    try {
      const updated = await SupportService.updateTicket(ticketId, payload);
      setTickets((prev) =>
        prev.map((t) => (t.id === ticketId ? updated : t))
      );
      return updated;
    } catch (err: any) {
      console.error(`[useSupport] Failed to update ticket ${ticketId}:`, err);
      setError(err?.message || 'Failed to update ticket');
      throw err;
    }
  }, []);

  // Delete a ticket
  const deleteTicket = useCallback(async (ticketId: string) => {
    setError(null);
    try {
      await SupportService.deleteTicket(ticketId);
      setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    } catch (err: any) {
      console.error(`[useSupport] Failed to delete ticket ${ticketId}:`, err);
      setError(err?.message || 'Failed to delete support ticket');
      throw err;
    }
  }, []);

  // Get single ticket by ID
  const getTicket = useCallback(async (ticketId: string): Promise<SupportTicketOut | null> => {
    setError(null);
    try {
      return await SupportService.getTicket(ticketId);
    } catch (err: any) {
      console.error(`[useSupport] Failed to get ticket ${ticketId}:`, err);
      setError(err?.message || 'Failed to get support ticket');
      return null;
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  return {
    tickets,
    loading,
    error,
    fetchTickets,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicket,
  };
};

