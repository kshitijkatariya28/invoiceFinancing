'use client';

import { useForm } from 'react-hook-form';
import { GovernanceProposalCreate } from '@/schemas/governance';
import { GovernanceService } from '@/services/governance.service';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function CreateProposalPage() {
  const { register, handleSubmit } = useForm<GovernanceProposalCreate>();
  const router = useRouter();

  const onSubmit = async (data: GovernanceProposalCreate) => {
    try {
      await GovernanceService.createProposal(data);
      toast.success('Proposal created successfully');
      router.push('/dashboard/governance');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create proposal');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Governance Proposal</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label>Title</label>
          <Input {...register('title', { required: true })} />
        </div>
        <div>
          <label>Description</label>
          <textarea
            {...register('description', { required: true })}
            className="w-full p-2 border rounded"
            rows={5}
          />
        </div>
        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
}
