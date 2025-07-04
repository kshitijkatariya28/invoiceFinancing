"use client";

import { useEffect, useState } from "react";
import { GovernanceProposalRead } from "@/schemas/governance";
import { GovernanceService } from "@/services/governance.service";
import { Loader } from "@/components/common/Loader";
import { toast } from "react-hot-toast";
import Link from "next/link";

export default function GovernanceDashboardPage() {
  const [proposals, setProposals] = useState<GovernanceProposalRead[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProposals = async () => {
      try {
        const data = await GovernanceService.listProposals();
        setProposals(data);
      } catch (error: any) {
        const msg = error?.message || "Failed to load proposals";
        setLoadError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchProposals();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <Loader />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="p-6 text-center text-red-600">
        {loadError}
      </div>
    );
  }

  if (proposals.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600">
        No proposals found.
        <div className="mt-4">
          <Link href="/dashboard/governance/submit" className="btn btn-primary">
            + Submit New Proposal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Governance Proposals</h1>
        <Link href="/dashboard/governance/submit" className="btn btn-primary">
          + New Proposal
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {proposals.map((proposal) => (
          <div
            key={proposal.id}
            className="border border-gray-200 p-4 rounded-md shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold mb-1">{proposal.title}</h2>
            <p className="text-sm text-gray-600 mb-2">
              Deadline: {new Date(proposal.deadline).toLocaleString()}
            </p>
            <p className="text-sm line-clamp-3 text-gray-700">
              {proposal.description}
            </p>
            {/* Optional link to view or vote */}
            {/* <Link href={`/dashboard/governance/${proposal.id}`} className="text-blue-600 text-sm mt-2 inline-block">View Details</Link> */}
          </div>
        ))}
      </div>
    </div>
  );
}
