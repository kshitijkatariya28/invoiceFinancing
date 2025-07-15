'use client';

import { useEffect, useState } from 'react';
import { GovernanceProposalRead, GovernanceVoteCreate } from '@/schemas/governance';
import { GovernanceService } from '@/services/governance.service';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function ProposalListPage() {
  const [proposals, setProposals] = useState<GovernanceProposalRead[]>([]);

  useEffect(() => {

    const fetchData = async() => {

      try {
      const proposals = await GovernanceService.listProposals();

      console.log("the data we are getting from list proposals is", proposals)

      setProposals(proposals);
        
      } catch (error: any) {

        console.log(error);
        toast.error(error.message)
        
      }

    }

    fetchData();
  
  }, []);

    const handleVote = async (vote: 'yes' | 'no', id: string) => {
    if (!id) return;

    try {
      const payload: GovernanceVoteCreate = {
        proposal_id: id as string,
        vote,
      };
      const response = await GovernanceService.castVote(payload);

      console.log("The response we are getting from cast vote", response);

      toast.success('Vote submitted successfully');
    } catch (err: any) {
      toast.error(err.message || 'Failed to cast vote');
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Governance Proposals</h1>
        <Link href="/dashboard/governance/createProposal">
          <Button>Create Proposal</Button>
        </Link>
      </div>
      <div className="space-y-4">
        {proposals.map((proposal) => (


          <div key={proposal.id}>
            <h2 className="font-semibold">{proposal.title}</h2>
            <p className="text-sm text-gray-600">{proposal.status}</p>
            <p className="text-xs text-gray-400">
              Created At: {new Date(proposal.created_at).toLocaleString()}
            </p>
             <div className="flex gap-4 mt-6">
        <Button onClick={() => handleVote('yes', proposal.id)}>Vote Yes</Button>
        <Button variant="destructive" onClick={() => handleVote('no', proposal.id)}>
          Vote No
        </Button>
      </div>
      </div>

            


        ))}
      </div>
    </div>
  );
}
