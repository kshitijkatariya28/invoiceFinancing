// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { ContractRead } from "@/schemas/contract";
// import { ContractService } from "@/services/contract.service";
// import { Loader } from "@/components/ui/Loader";
// import { toast } from "react-hot-toast";

// export default function ContractListPage() {
//   const [contracts, setContracts] = useState<ContractRead[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     async function fetchContracts() {
//       try {
//         const data = await ContractService.listContracts();
//         console.log("The data we are getitng from list contract is", data);
//         setContracts(data);
//       } catch (err) {
//         console.error("Failed to fetch contracts:", err);
//         setError("Failed to load contracts. Please try again later.");
//         toast.error("Error loading contracts");
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchContracts();
//   }, []);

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
//         {error}
//       </div>
//     );
//   }

//   if (contracts.length === 0) {
//     return (
//       <div className="p-6 text-center text-gray-500">
//         No contracts available.
//         <br />
//         <Link href="/dashboard/contracts/create" className="btn btn-primary mt-4">
//           Create Contract
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">All Contracts</h1>
//         <Link href="/dashboard/contracts/create" className="btn btn-primary">
//           + New Contract
//         </Link>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {contracts.map((contract) => (
//           <Link
//             key={contract.id}
//             href={`/dashboard/contracts/${contract.id}`}
//             className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
//           >
//             <h2 className="text-lg font-semibold">{contract.title}</h2>
//             <p className="text-sm text-gray-500 mb-2">
//               Status: <span className="capitalize">{contract.status}</span>
//             </p>
//             <p className="text-sm">
//               {new Date(contract.start_date).toLocaleDateString()} &rarr;{" "}
//               {new Date(contract.end_date).toLocaleDateString()}
//             </p>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }



'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { ContractRead } from "@/schemas/contract";
import { ContractService } from "@/services/contract.service";
import { Loader } from "@/components/ui/Loader";
import { toast } from "react-hot-toast";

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
        <Link href="/dashboard/contracts/create" className="btn mt-4">
          Create Contract
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">All Contracts</h1>
        <Link href="/dashboard/contracts/createContract" className="btn">
          + New Contract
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
