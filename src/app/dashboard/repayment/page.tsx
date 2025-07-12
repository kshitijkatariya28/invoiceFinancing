// 'use client';

// import { useEffect, useState } from 'react';
// import Link from 'next/link';
// import { RepaymentOut } from '@/schemas/repayment';
// import { RepaymentService } from '@/services/repayment.service';
// import { toast } from 'react-hot-toast';
// import { Button } from '@/components/ui/Button';

// export default function RepaymentListPage() {
//   const [repayments, setRepayments] = useState<RepaymentOut[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetch = async () => {
//       try {
//         const data = await RepaymentService.listRepayments();
//         console.log("response fromrepaymensis",data);
//         setRepayments(data);
//       } catch (err: any) {
//         toast.error(err.message || 'Failed to fetch repayments');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetch();
//   }, []);

//   if (loading) return <p className="p-6">Loading...</p>;

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-semibold">Repayments</h1>
//         <Link href="/admin/repayment/create">
//           <Button>+ Create Repayment</Button>
//         </Link>
//       </div>

//       <div className="grid gap-4">
//         {repayments.map((r) => (
//           <Link
//             href={`/admin/repayment/${r.id}`}
//             key={r.id}
//             className="block p-4 border rounded hover:shadow"
//           >
//             <div className="font-semibold">Invoice: {r.invoice_id}</div>
//             <div>Payer: {r.payer_id}</div>
//             <div>Amount: {r.amount} {r.currency}</div>
//             <div>Paid At: {r?.created_at?.split("T")[0]}</div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { RepaymentService } from '@/services/repayment.service';
import { RepaymentOut } from '@/schemas/repayment';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function RepaymentListPage() {
  const [repayments, setRepayments] = useState<RepaymentOut[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await RepaymentService.listRepayments();
        setRepayments(data);
      } catch (err: any) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className='flex justify-between items-center w-full mb-10'>
      <h1 className="text-2xl font-bold mb-4">Repayment List</h1>
      <Link href={"/dashboard/repayment/createRepayment"}>
          <Button>Create Repayment</Button>
      </Link>

      </div>
      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Invoice ID</th>
            <th className="px-4 py-2">Amount</th>
            <th className="px-4 py-2">Currency</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {repayments.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="px-4 py-2">{r.id.slice(0, 8)}...</td>
              <td className="px-4 py-2">{r.invoice_id.slice(0, 8)}...</td>
              <td className="px-4 py-2">{r.amount}</td>
              <td className="px-4 py-2">{r.currency}</td>
              <td className="px-4 py-2">{(r as any).status || '—'}</td>
              <td className="px-4 py-2">
                <Button size="sm" onClick={() => router.push(`/dashboard/repayment/${r.id}`)}>
                  View
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
