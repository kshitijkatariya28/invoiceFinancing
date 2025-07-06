import { useState, useEffect, useCallback } from 'react';
import {
  ContractCreate,
  ContractOut,
  ContractRead,
  ContractUpdate,
} from '@/schemas/contract';
import { ContractService } from '@/services/contract.service';

export const useContracts = () => {
  const [contracts, setContracts] = useState<ContractRead[]>([]);
  const [selectedContract, setSelectedContract] = useState<ContractRead | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all contracts
  const fetchContracts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await ContractService.listContracts();
      setContracts(result);
    } catch (err: any) {
      console.error('[useContracts] Failed to fetch contracts:', err);
      setError(err?.message || 'Failed to fetch contracts');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch contract by ID
  const fetchContractById = useCallback(async (contractId: string) => {
    setLoading(true);
    setError(null);
    try {
      const contract = await ContractService.getContractById(contractId);
      setSelectedContract(contract);
    } catch (err: any) {
      console.error(`[useContracts] Failed to fetch contract ${contractId}:`, err);
      setError(err?.message || 'Failed to fetch contract');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new contract
  const createContract = useCallback(async (payload: ContractCreate): Promise<ContractRead | null> => {
    setLoading(true);
    setError(null);
    try {
      const newContract = await ContractService.createContract(payload);
      setContracts(prev => [...prev, newContract]);
      return newContract;
    } catch (err: any) {
      console.error('[useContracts] Failed to create contract:', err);
      setError(err?.message || 'Failed to create contract');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update existing contract
  const updateContract = useCallback(async (contractId: string, payload: ContractUpdate): Promise<ContractRead | null> => {
    setLoading(true);
    setError(null);
    try {
      const updated = await ContractService.updateContract(contractId, payload);
      setContracts(prev =>
        prev.map(c => (c.id === contractId ? updated : c))
      );
      return updated;
    } catch (err: any) {
      console.error(`[useContracts] Failed to update contract ${contractId}:`, err);
      setError(err?.message || 'Failed to update contract');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContracts();
  }, [fetchContracts]);

  return {
    contracts,
    selectedContract,
    loading,
    error,
    fetchContracts,
    fetchContractById,
    createContract,
    updateContract,
  };
};
