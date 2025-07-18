'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { ContractRead } from "@/schemas/contract";
import { ContractService } from "@/services/contract.service";
import { Loader } from "@/components/ui/Loader";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";

export default function ContractListPage() {
  const [contracts, setContracts] = useState<ContractRead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchContracts() {
      try {
        const data = await ContractService.listContracts();

        console.log("The contracts we are getting are", data)
        setContracts(data);
      } catch (err) {
        setError("Failed to load contracts. Please try again later.");
        toast.error("Error loading contracts");
      } finally {
        setLoading(false);
      }
    }

    fetchContracts();
  }, []);

  if (loading) return <div className="flex justify-center"><Loader /></div>;

  if (error) return <p className="text-red-500 text-center">{error}</p>;

  if (contracts.length === 0) {
    return (
      <div className="p-6 text-center">
        No contracts found.
        <br />
        <Link href="/dashboard/contracts/createContract" className="btn mt-4">
          <Button>
            Create Contract
            </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">All Contracts</h1>
        <Link href="/dashboard/contracts/createContract" className="btn">
          <Button>
            + New Contract
            </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contracts.map((contract, index) => (
          <div key={index}>

          <Link
            key={contract.id}
            href={`/dashboard/contracts/${contract.id}`}
            className="border rounded-md p-4 hover:shadow"
          >
            <h2 className="text-lg font-semibold">Id #{contract.id}</h2>
          </Link>
          <p>Name: <strong>{contract.name}</strong></p>
            <p>
              Type: {contract.contract_type}
            </p>
          </div>

        ))}
      </div>
    </div>
  );
}
