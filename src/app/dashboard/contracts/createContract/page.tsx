'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ContractCreate } from '@/schemas/contract';
import { ContractService } from '@/services/contract.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function CreateContractPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<ContractCreate>({
    name: '',
    description: '',
    address: "",
    contract_type: "",
    chain_id: "",
    abi: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const response = await ContractService.createContract(formData);

      console.log("The response we are getting from  create Contract is",response);
      toast.success('Contract created successfully');
      router.push('/dashboard/contracts');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to create contract');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create New Contract</h1>
      <div className="space-y-4">
        <Input name="name" value={formData.name} onChange={handleChange} placeholder="Contract Name" />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border rounded p-2"
        />
        <Input type="text" name="address" placeholder='Contract Address' value={formData.address} onChange={handleChange} />
        <Input type="text" name="abi" placeholder='Contract ABI' value={formData.abi} onChange={handleChange} />
        <Input type="text" name="contract_type" placeholder='Contract Type' value={formData.contract_type} onChange={handleChange} />
        <Input type="number" name="chain_id" value={formData.chain_id} onChange={handleChange} placeholder="Chain Id" />
        <Button onClick={handleSubmit}>Create</Button>
      </div>
    </div>
  );
}
