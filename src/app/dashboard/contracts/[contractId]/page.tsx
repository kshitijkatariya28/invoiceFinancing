// // src/app/dashboard/contracts/[contractId]/page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import { ContractRead } from "@/schemas/contract";
// import { ContractService } from "@/services/contract.service";
// import { Loader } from "@/components/ui/Loader";
// import { toast } from "react-hot-toast";

// export default function ContractDetailPage() {
//   const params = useParams();
//   const contractId = params?.contractId as string;

//   const [contract, setContract] = useState<ContractRead | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     async function fetchContract() {
//       if (!contractId) {
//         setError("Contract ID is missing.");
//         setLoading(false);
//         return;
//       }

//       try {
//         const data = await ContractService.getContractById(contractId);
//         setContract(data);
//       } catch (err) {
//         console.error("Failed to fetch contract:", err);
//         setError("Failed to load contract. Please try again.");
//         toast.error("Error loading contract");
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchContract();
//   }, [contractId]);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-[200px]">
//         <Loader />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-6 text-red-600 text-center">
//         <p>{error}</p>
//       </div>
//     );
//   }

//   if (!contract) {
//     return (
//       <div className="p-6 text-center text-gray-600">
//         Contract not found or does not exist.
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       <h1 className="text-2xl font-bold mb-4">{contract.title}</h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//         <div>
//           <p className="font-semibold">Status:</p>
//           <p>{contract.status}</p>
//         </div>
//         <div>
//           <p className="font-semibold">Start Date:</p>
//           <p>{new Date(contract.start_date).toLocaleDateString()}</p>
//         </div>
//         <div>
//           <p className="font-semibold">End Date:</p>
//           <p>{new Date(contract.end_date).toLocaleDateString()}</p>
//         </div>
//         <div>
//           <p className="font-semibold">Created At:</p>
//           <p>{new Date(contract.created_at).toLocaleString()}</p>
//         </div>
//       </div>

//       {contract.description && (
//         <div className="bg-gray-100 p-4 rounded-md">
//           <p className="font-semibold mb-2">Description:</p>
//           <p>{contract.description}</p>
//         </div>
//       )}
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ContractRead, ContractUpdate } from '@/schemas/contract';
import { ContractService } from '@/services/contract.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function ContractDetailPage() {
  // const { contractId } = useParams();
    const params = useParams();
  const contractId = params!.contractId;
  const router = useRouter();

  const [contract, setContract] = useState<ContractRead | null>(null);
  const [formData, setFormData] = useState<ContractUpdate>({
    name: '',
    description: '',
    address: "",
    // contract_type: "",
    // chain_id: ""
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContract = async () => {
      try {
        const data = await ContractService.getContractById(contractId as string);

        console.log("The contract details i am getting is", data)
        setContract(data);
        setFormData({
          name: data.name,
          description: data.description,
          // contract_type: data.contract_type,
          address: data?.address,
          // chain_id: data?.chain_id
        });
      } catch (err: any) {
        toast.error(err?.message || 'Failed to fetch contract');
      } finally {
        setLoading(false);
      }
    };

    fetchContract();
  }, [contractId]);

  const handleUpdate = async () => {
    try {
      const updated = await ContractService.updateContract(contractId as string, formData);

      console.log("The updated data response is", updated);
      setContract(updated);
      setEditing(false);
      toast.success('Contract updated');
    } catch (err: any) {
      toast.error(err?.message || 'Update failed');
    }
  };

  const handleDelete = async () => {
    const confirm = window.confirm('Are you sure you want to delete this contract?');
    if (!confirm) return;

    try {
      await ContractService.deleteContract(contractId as string);

      toast.success('Contract deleted successfully');
      router.push('/dashboard/contracts');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to delete contract');
    }
  };

  if (loading) return <p className="text-center mt-6">Loading...</p>;
  if (!contract) return <p className="text-center mt-6 text-red-500">Contract not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Contract Details</h1>

      {!editing ? (
        <>
          <p><strong>Name:</strong> {contract?.name}</p>
          <p><strong>Type:</strong> {contract?.contract_type}</p>
          <p><strong>Address:</strong> {contract?.address}</p>
          <p><strong>Chain Id:</strong> {contract?.chain_id}</p>
          <p><strong>Description:</strong> {contract?.description}</p>
          <div className="mt-6 flex gap-4">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </div>
        </>
      ) : (
        <div className="space-y-4">
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Title"
          />
          <textarea
            className="w-full border rounded p-2"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Description"
          />
          <Input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
          {/* <Input
            type="text"
            value={formData.chain_id}
            onChange={(e) => setFormData({ ...formData, chain_id: e.target.value })}
          />
          <Input
            value={formData.contract_type}
            onChange={(e) => setFormData({ ...formData, contract_type: e.target.value})}
            placeholder="contract Ty"
          /> */}
          <div className="flex gap-4 mt-4">
            <Button onClick={handleUpdate}>Save</Button>
            <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </div>
      )}
    </div>
  );
}
