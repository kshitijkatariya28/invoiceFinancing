"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { GovernanceProposalRead, GovernanceVoteCreate } from "@/schemas/governance";
import { GovernanceService } from "@/services/governance.service";
import { toast } from "react-hot-toast";
import { Loader } from "@/components/common/Loader";
import { useAuth } from "@/hooks/useAuth";

export default function GovernanceProposalPage() {
  const { id: proposalId } = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [proposal, setProposal] = useState<GovernanceProposalRead | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [hasVoted, setHasVoted] = useState(false); // Optionally track vote state

  useEffect(() => {
    const fetchProposal = async () => {
      try {
        const res = await GovernanceService.listProposals();
        const found = res.find((p) => p.id === proposalId);
        if (!found) throw new Error("Proposal not found");
        setProposal(found);
      } catch (error: any) {
        toast.error(error?.message || "Failed to load proposal");
        router.push("/dashboard/governance");
      } finally {
        setLoading(false);
      }
    };

    if (proposalId) fetchProposal();
  }, [proposalId, router]);

  const handleVote = async (vote: "yes" | "no" | "abstain") => {
    if (!user?.id || !proposal?.id) return;

    const payload: GovernanceVoteCreate = {
      proposal_id: proposal.id,
      voter_id: user.id,
      vote,
    };

    try {
      setVoting(true);
      await GovernanceService.castVote(payload);
      toast.success("Vote submitted");
      setHasVoted(true);
    } catch (error: any) {
      toast.error(error?.message || "Failed to cast vote");
    } finally {
      setVoting(false);
    }
  };

  if (loading || authLoading || !proposal) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">{proposal.title}</h1>
      <p className="text-sm text-gray-600 mb-4">
        Deadline: {new Date(proposal.deadline).toLocaleString()}
      </p>
      <p className="text-gray-800 mb-6 whitespace-pre-line">{proposal.description}</p>

      <div className="border-t pt-4">
        <h2 className="text-lg font-semibold mb-2">Cast Your Vote</h2>
        {hasVoted ? (
          <div className="text-green-600 font-semibold">
            Your vote has been submitted.
          </div>
        ) : (
          <div className="flex gap-4">
            <button
              disabled={voting}
              className="btn btn-success"
              onClick={() => handleVote("yes")}
            >
              👍 Yes
            </button>
            <button
              disabled={voting}
              className="btn btn-error"
              onClick={() => handleVote("no")}
            >
              👎 No
            </button>
            <button
              disabled={voting}
              className="btn btn-neutral"
              onClick={() => handleVote("abstain")}
            >
              🤷 Abstain
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
