'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { GovernanceProposalRead, GovernanceVoteCreate } from '@/schemas/governance';
import { GovernanceService } from '@/services/governance.service';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

export default function ProposalDetailPage() {
  // const { proposalId:id } = useParams();
  const params = useParams();
  const id = params!.proposalId;
  const [proposal, setProposal] = useState<GovernanceProposalRead | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchData = async() => {

      try {

            const proposal = await GovernanceService.getProposal(id as string);

            setProposal(proposal);
        
      } catch (error: any) {

        console.log(error);
        toast.error(error.message)
        
      }

    }
    fetchData();

  }, [id]);



  if (!proposal) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">{proposal.title}</h1>
      <p>{proposal.description}</p>
      <p className="text-gray-600">Status: {proposal.status}</p>
      <p className="text-gray-400 text-sm">Created at: {new Date(proposal.created_at).toLocaleString()}</p>

   
    </div>
  );
}
