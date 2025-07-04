"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { ProposalForm } from "@/components/forms/governance/ProposalForm";
import { Loader } from "@/components/common/Loader";

export default function SubmitProposalPage() {
  const router = useRouter();
  const { user, loading, error } = useAuth();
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
        You must be logged in to submit a proposal.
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
      <h1 className="text-2xl font-bold mb-4">Submit New Proposal</h1>
      <ProposalForm creatorId={user.id} />
    </div>
  );
}
