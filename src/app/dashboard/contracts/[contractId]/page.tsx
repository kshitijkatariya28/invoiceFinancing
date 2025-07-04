// src/app/dashboard/contracts/[contractId]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ContractRead } from "@/schemas/contract";
import { ContractService } from "@/services/contract.service";
import { Loader } from "@/components/common/Loader";
import { toast } from "react-hot-toast";

export default function ContractDetailPage() {
  const params = useParams();
  const contractId = params?.contractId as string;

  const [contract, setContract] = useState<ContractRead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchContract() {
      if (!contractId) {
        setError("Contract ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const data = await ContractService.getContractById(contractId);
        setContract(data);
      } catch (err) {
        console.error("Failed to fetch contract:", err);
        setError("Failed to load contract. Please try again.");
        toast.error("Error loading contract");
      } finally {
        setLoading(false);
      }
    }

    fetchContract();
  }, [contractId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-600 text-center">
        <p>{error}</p>
      </div>
    );
  }

  if (!contract) {
    return (
      <div className="p-6 text-center text-gray-600">
        Contract not found or does not exist.
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{contract.title}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <p className="font-semibold">Status:</p>
          <p>{contract.status}</p>
        </div>
        <div>
          <p className="font-semibold">Start Date:</p>
          <p>{new Date(contract.start_date).toLocaleDateString()}</p>
        </div>
        <div>
          <p className="font-semibold">End Date:</p>
          <p>{new Date(contract.end_date).toLocaleDateString()}</p>
        </div>
        <div>
          <p className="font-semibold">Created At:</p>
          <p>{new Date(contract.created_at).toLocaleString()}</p>
        </div>
      </div>

      {contract.description && (
        <div className="bg-gray-100 p-4 rounded-md">
          <p className="font-semibold mb-2">Description:</p>
          <p>{contract.description}</p>
        </div>
      )}
    </div>
  );
}
