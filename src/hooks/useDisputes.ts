import { useCallback, useEffect, useState } from 'react';
import {
  DisputeCreate,
  DisputeOut,
  DisputeUpdate,
} from '@/schemas/dispute';
import { DisputeService } from '@/services/dispute.service';

export const useDisputes = () => {
  const [disputes, setDisputes] = useState<DisputeOut[]>([]);
  const [selectedDispute, setSelectedDispute] = useState<DisputeOut | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all disputes (admin)
  const fetchAllDisputes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await DisputeService.listDisputesForUser(''); // Optionally pass admin flag
      setDisputes(result);
    } catch (err: any) {
      console.error('[useDisputes] Failed to fetch disputes:', err);
      setError(err?.message || 'Failed to load disputes');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch disputes for a user
  const fetchDisputesByUser = useCallback(async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await DisputeService.listDisputesForUser(userId);
      setDisputes(result);
    } catch (err: any) {
      console.error(`[useDisputes] Failed to fetch disputes for user ${userId}:`, err);
      setError(err?.message || 'Failed to load user disputes');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch disputes for an invoice
  const fetchDisputesByInvoice = useCallback(async (invoiceId: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await DisputeService.listDisputesForInvoice(invoiceId);
      setDisputes(result);
    } catch (err: any) {
      console.error(`[useDisputes] Failed to fetch disputes for invoice ${invoiceId}:`, err);
      setError(err?.message || 'Failed to load invoice disputes');
    } finally {
      setLoading(false);
    }
  }, []);

  // Get dispute by ID
  const fetchDisputeById = useCallback(async (disputeId: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await DisputeService.getDisputeById(disputeId);
      setSelectedDispute(result);
    } catch (err: any) {
      console.error(`[useDisputes] Failed to fetch dispute ${disputeId}:`, err);
      setError(err?.message || 'Failed to fetch dispute');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create dispute
  const createDispute = useCallback(async (payload: DisputeCreate): Promise<DisputeOut | null> => {
    setLoading(true);
    setError(null);
    try {
      const result = await DisputeService.createDispute(payload);
      setDisputes(prev => [...prev, result]);
      return result;
    } catch (err: any) {
      console.error('[useDisputes] Failed to create dispute:', err);
      setError(err?.message || 'Failed to create dispute');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update dispute
  const updateDispute = useCallback(async (disputeId: string, payload: DisputeUpdate): Promise<DisputeOut | null> => {
    setLoading(true);
    setError(null);
    try {
      const result = await DisputeService.updateDispute(disputeId, payload);
      setDisputes(prev =>
        prev.map(d => (d.id === disputeId ? result : d))
      );
      return result;
    } catch (err: any) {
      console.error(`[useDisputes] Failed to update dispute ${disputeId}:`, err);
      setError(err?.message || 'Failed to update dispute');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    disputes,
    selectedDispute,
    loading,
    error,
    fetchAllDisputes,
    fetchDisputesByUser,
    fetchDisputesByInvoice,
    fetchDisputeById,
    createDispute,
    updateDispute,
  };
};
