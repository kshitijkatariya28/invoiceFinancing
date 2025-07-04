"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { ContractForm } from "@/components/forms/contract/ContractForm";
import { Loader } from "@/components/common/Loader";

export default function CreateContractPage() {
  const router = useRouter();
  const { user, loading, error } = useAuth(); // Assume this returns { user, loading, error }
  const [clientReady, setClientReady] = useState(false);

  useEffect(() => {
    setClientReady(true);
  }, []);

  if (!clientReady || loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <Loader />
      </div>
    );
  }

  if (error || !user?.id) {
    return (
      <div className="p-6 text-red-600 text-center">
        Failed to load user. Please log in again.
        <button
          onClick={() => router.push("/auth/login")}
          className="btn btn-secondary mt-4"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Create a New Contract</h1>
      <ContractForm />
    </div>
  );
}

