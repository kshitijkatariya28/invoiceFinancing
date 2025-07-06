import { useCallback, useState } from 'react';
import {
  FinanceRequestCreate,
  FinanceRequestOut,
  FinanceBidCreate,
  FinanceBidOut,
} from '@/schemas/finance';
import { FinanceService } from '@/services/finance.service';

export const useFinance = () => {
  const [requests, setRequests] = useState<FinanceRequestOut[]>([]);
  const [bids, setBids] = useState<FinanceBidOut[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all finance requests
  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await FinanceService.getAllFinanceRequests();
      setRequests(result);
    } catch (err: any) {
      console.error('[useFinance] Failed to fetch finance requests:', err);
      setError(err?.message || 'Failed to load finance requests');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch all finance bids
  const fetchBids = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await FinanceService.getAllFinanceBids();
      setBids(result);
    } catch (err: any) {
      console.error('[useFinance] Failed to fetch finance bids:', err);
      setError(err?.message || 'Failed to load finance bids');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a finance request
  const createRequest = useCallback(
    async (payload: FinanceRequestCreate): Promise<FinanceRequestOut | null> => {
      setLoading(true);
      setError(null);
      try {
        const newRequest = await FinanceService.createRequest(payload);
        setRequests((prev) => [...prev, newRequest]);
        return newRequest;
      } catch (err: any) {
        console.error('[useFinance] Failed to create request:', err);
        setError(err?.message || 'Failed to create finance request');
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Create a finance bid
  const createBid = useCallback(
    async (payload: FinanceBidCreate): Promise<FinanceBidOut | null> => {
      setLoading(true);
      setError(null);
      try {
        const newBid = await FinanceService.createFinanceBid(payload);
        setBids((prev) => [...prev, newBid]);
        return newBid;
      } catch (err: any) {
        console.error('[useFinance] Failed to create bid:', err);
        setError(err?.message || 'Failed to create finance bid');
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    requests,
    bids,
    loading,
    error,
    fetchRequests,
    fetchBids,
    createRequest,
    createBid,
  };
};

